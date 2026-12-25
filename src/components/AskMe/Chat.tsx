"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Faq } from "@/data/profile";
import { MAX_MESSAGES, MAX_QUESTION_LENGTH } from "@/lib/limits";
import styles from "./AskMe.module.scss";

type Message = { role: "user" | "assistant"; content: string };

const GENERIC_ERROR = "Something went wrong. Please try again.";

type Props = { name: string; faqs: Faq[]; aiEnabled: boolean };

export default function Chat({ name, faqs, aiEnabled }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const asked = new Set(messages.map((m) => m.content));
  const suggestions = faqs.filter((f) => !asked.has(f.question));

  useEffect(() => () => abortRef.current?.abort(), []);

  // Scroll only the chat box, never the page.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, error]);

  function showAnswer({ question, answer }: Faq) {
    if (busy) return;
    setError("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { role: "assistant", content: answer },
    ]);
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;

    // Keep an odd number of recent messages, so the history starts with a question.
    const history: Message[] = [...messages, { role: "user" as const, content: question }].slice(
      -(MAX_MESSAGES - 1),
    );
    const controller = new AbortController();
    abortRef.current = controller;
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setError("");
    setBusy(true);

    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? GENERIC_ERROR);
      }

      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += value;
        const content = answer;
        setMessages((prev) =>
          prev.at(-1)?.role === "assistant"
            ? [...prev.slice(0, -1), { role: "assistant", content }]
            : [...prev, { role: "assistant", content }],
        );
      }
    } catch (e) {
      if (controller.signal.aborted) return;
      if (answer) {
        setError("The answer was cut off. Please ask again.");
      } else {
        // Nothing came back: put the question in the box so it can be retried.
        setMessages((prev) => prev.slice(0, -1));
        setInput(question);
        setError(e instanceof Error && !(e instanceof TypeError) ? e.message : GENERIC_ERROR);
      }
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!aiEnabled) {
      sendRef.current?.focus(); // pressing Enter shows the tooltip too
      return;
    }
    ask(input);
  }

  const waiting = busy && messages.at(-1)?.role === "user";

  return (
    <div className={styles.chat}>
      <div
        ref={logRef}
        className={styles.log}
        role="log"
        aria-label="Conversation"
        aria-busy={busy}
        tabIndex={0}
      >
        {messages.length === 0 && (
          <p className={styles.intro}>
            {aiEnabled
              ? "This AI assistant answers questions about my skills, projects and experience. Pick one to start, or type your own."
              : "Pick a question to learn about my skills, projects and experience."}
          </p>
        )}
        {messages.map((m, i) => (
          <p key={i} className={m.role === "user" ? styles.user : styles.assistant}>
            {m.content}
          </p>
        ))}
        {waiting && <p className={`${styles.assistant} ${styles.waiting}`}>Thinking…</p>}
      </div>

      {suggestions.length > 0 && (
        <div className={styles.suggestions}>
          {suggestions.map((f) => (
            <button key={f.question} type="button" disabled={busy} onClick={() => showAnswer(f)}>
              {f.question}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      <form className={styles.form} onSubmit={onSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder={`Ask about ${name}'s work`}
          aria-label="Your question"
          autoComplete="off"
        />
        {aiEnabled ? (
          <button type="submit" disabled={busy || !input.trim()}>
            Ask
          </button>
        ) : (
          // aria-disabled, not disabled: a disabled button can't take focus, so
          // keyboard and touch users would never see the tooltip.
          <span className={styles.sendWrap}>
            <button ref={sendRef} type="submit" aria-disabled="true" aria-describedby="ask-tooltip">
              Ask
            </button>
            <span id="ask-tooltip" role="tooltip" className={styles.tooltip}>
              Typed questions aren&apos;t available yet. Please pick one of the suggested questions, or email me.
            </span>
          </span>
        )}
      </form>
      {aiEnabled && (
        <p className={styles.note}>
          Answers to typed questions are AI-generated from this site&apos;s content and can be wrong.
          They are sent to Anthropic&apos;s Claude, so please don&apos;t share anything private.
        </p>
      )}
    </div>
  );
}
