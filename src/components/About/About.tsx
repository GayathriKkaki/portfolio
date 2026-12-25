import { profile } from "@/data/profile";
import Section from "../Section/Section";
import styles from "./About.module.scss";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className={styles.text}>
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
