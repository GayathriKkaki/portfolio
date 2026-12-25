import { certifications, education } from "@/data/profile";
import Section from "../Section/Section";
import styles from "./Education.module.scss";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education" soft>
      <div className={styles.grid}>
        {education.map((ed) => (
          <div key={ed.school} className={styles.card}>
            <h3>{ed.degree}</h3>
            <p>{ed.school}</p>
            <p className={styles.dates}>
              {ed.start} – {ed.end}
              {ed.note && ` · ${ed.note}`}
            </p>
          </div>
        ))}
        {certifications.length > 0 && (
          <div className={styles.card}>
            <h3>Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
