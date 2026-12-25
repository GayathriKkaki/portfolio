import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { profile } from "@/data/profile";
import { aiEnabled } from "@/lib/assistant";
import Button from "../Button/Button";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.hello}>Hi, I&apos;m</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>
            {profile.role} <span aria-hidden="true">·</span> {profile.location}
          </p>
          <p className={styles.tagline}>{profile.tagline}</p>
          <div className={styles.actions}>
            <Button href="/#projects">View my work</Button>
            <Button href="/#ask" variant="ghost">
              {aiEnabled ? "Ask AI about me" : "Ask about my work"}
            </Button>
            <Button href={profile.resumeUrl} variant="ghost" download>
              Download résumé
            </Button>
          </div>
        </div>
        <div className={styles.aside}>
          <Image
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            className={styles.portrait}
            sizes="220px"
            placeholder="blur"
            preload
          />
          <dl className={styles.highlights}>
            {profile.highlights.map((h) => (
              <div key={h.label}>
                <dt>{h.label}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
