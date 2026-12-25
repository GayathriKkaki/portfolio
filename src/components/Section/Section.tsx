import type { ReactNode } from "react";
import styles from "./Section.module.scss";

type Props = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  soft?: boolean;
};

export default function Section({ id, title, eyebrow, children, soft }: Props) {
  return (
    <section id={id} className={soft ? `${styles.section} ${styles.soft}` : styles.section} aria-labelledby={`${id}-title`}>
      <div className="container">
        {eyebrow && <p className={`reveal ${styles.eyebrow}`}>{eyebrow}</p>}
        <h2 id={`${id}-title`} className={`reveal ${styles.title}`}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
