import { experience } from "@/data/profile";
import Section from "../Section/Section";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className={styles.timeline}>
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className={`reveal ${styles.item}`}>
            <div className={styles.head}>
              <h3>
                {job.role} <span>· {job.company}</span>
              </h3>
              <p className={styles.dates}>
                {job.start} – {job.end}
                {job.location && ` · ${job.location}`}
              </p>
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
