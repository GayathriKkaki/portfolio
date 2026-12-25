import { profile } from "@/data/profile";
import Button from "../Button/Button";
import Section from "../Section/Section";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className={styles.box}>
        <p>
          Have a frontend role or project in mind? Email is the best way to reach me, or you can find me
          on LinkedIn.
        </p>
        <div className={styles.actions}>
          <Button href={`mailto:${profile.email}`}>{profile.email}</Button>
          {profile.socials.map((s) => (
            <Button key={s.href} href={s.href} variant="ghost" external>
              {s.label}
            </Button>
          ))}
        </div>
      </div>
    </Section>
  );
}
