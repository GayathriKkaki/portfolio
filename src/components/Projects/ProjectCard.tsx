import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";
import styles from "./Projects.module.scss";

export default function ProjectCard({ project }: { project: Project }) {
  const hasLinks = project.caseStudy || project.liveUrl || project.repoUrl;

  return (
    <article className={`reveal ${styles.card} ${project.featured ? styles.featured : ""}`}>
      {project.image && (
        <div className={styles.thumb}>
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes={project.featured ? "(max-width: 1100px) 100vw, 1032px" : "(max-width: 720px) 100vw, 50vw"}
          />
        </div>
      )}
      <div className={styles.body}>
        <div>
          <h3>{project.title}</h3>
          {project.context && <p className={styles.context}>{project.context}</p>}
        </div>
        <p>{project.summary}</p>
        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {hasLinks && (
          <div className={styles.links}>
            {project.caseStudy && <Link href={`/projects/${project.slug}`}>Case study →</Link>}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit website ↗
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
