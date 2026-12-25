import { faqs, profile } from "@/data/profile";
import { aiEnabled } from "@/lib/assistant";
import Section from "../Section/Section";
import Chat from "./Chat";

export default function AskMe() {
  return (
    <Section id="ask" eyebrow={aiEnabled ? "Ask AI" : "Q&A"} title="Ask about my work" soft>
      <Chat name={profile.name.split(" ")[0]} faqs={faqs} aiEnabled={aiEnabled} />
    </Section>
  );
}
