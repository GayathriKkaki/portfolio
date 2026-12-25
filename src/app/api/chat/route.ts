import Anthropic from "@anthropic-ai/sdk";
import { systemPrompt } from "@/lib/assistant";
import { MAX_MESSAGES, MAX_QUESTION_LENGTH } from "@/lib/limits";

// Best-effort limit per visitor. It is held in memory, so each server instance
// counts separately: also set a spend limit in the Claude Console.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 15;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

function parseMessages(body: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null;

  const parsed: Anthropic.Beta.BetaMessageParam[] = [];
  for (const [i, message] of messages.entries()) {
    // Turns alternate, starting and ending with the visitor.
    const role = i % 2 === 0 ? "user" : "assistant";
    const content = message?.content;
    const limit = role === "user" ? MAX_QUESTION_LENGTH : 8000;
    if (message?.role !== role || typeof content !== "string") return null;
    if (!content.trim() || content.length > limit) return null;
    parsed.push({ role, content });
  }
  return parsed.length % 2 === 1 ? parsed : null;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return fail("That question couldn't be read. Please try a shorter one.", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail("That's a lot of questions! Please try again in a few minutes.", 429);

  try {
    const client = new Anthropic({ timeout: 30_000, maxRetries: 1 });
    const stream = client.beta.messages.stream(
      {
        model: "claude-opus-5-6",
        max_tokens: 2000, // answers are short; this caps the cost of any one reply
        output_config: { effort: "low" },
        system: systemPrompt(),
        messages,
        // If a safety check wrongly declines a question, retry it on another model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
      },
      { signal: request.signal },
    );

    async function* readText() {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          yield event.delta.text;
        }
      }
    }

    // Wait for the first words, so earlier failures still get a real error status.
    const text = readText();
    const first = await text.next();
    if (first.done) return fail("I can't answer that one. Try asking about skills or experience.", 422);

    const encoder = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(first.value));
      },
      async pull(controller) {
        try {
          const next = await text.next();
          if (next.done) controller.close();
          else controller.enqueue(encoder.encode(next.value));
        } catch (error) {
          console.error("Chat stream interrupted:", error);
          controller.error(error);
        }
      },
      cancel() {
        stream.abort();
      },
    });

    return new Response(body, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return fail("The assistant is busy right now. Please try again in a minute.", 429);
    }
    // Usually missing or invalid credentials: see "AI assistant" in the README.
    console.error("Chat request failed:", error);
    return fail("The assistant isn't available right now. You can email me from the Contact section instead.", 503);
  }
}
