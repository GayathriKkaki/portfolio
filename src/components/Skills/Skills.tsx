import { skills } from "@/data/profile";
import Section from "../Section/Section";
import styles from "./Skills.module.scss";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className={styles.grid}>
        {skills.map((group) => (
          <div key={group.group} className={`reveal ${styles.card}`}>
            <h3>{group.group}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
