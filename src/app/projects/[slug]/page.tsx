import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/profile";
import styles from "./page.module.scss";

const withCaseStudy = projects.filter((p) => p.caseStudy);

export function generateStaticParams() {
  return withCaseStudy.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = withCaseStudy.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = withCaseStudy.find((p) => p.slug === slug);
  if (!project?.caseStudy) notFound();
  const { overview, role, built, features, versions, outcome } = project.caseStudy;

  return (
    <article className={`container ${styles.page}`}>
      <Link href="/#projects" className={styles.back}>
        ← All projects
      </Link>
      <h1>{project.title}</h1>
      {project.context && <p className={styles.context}>{project.context}</p>}
      <p className={styles.summary}>{project.summary}</p>
      <ul className={styles.tags}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <section>
        <h2>Overview</h2>
        <p>{overview}</p>
      </section>
      {features && (
        <section>
          <h2>What it does</h2>
          <ul>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      )}
      {versions && (
        <section>
          <h2>How it evolved</h2>
          <ol className={styles.versions}>
            {versions.map((v) => (
              <li key={v.name}>
                <h3>{v.name}</h3>
                <p>{v.change}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {role && (
        <section>
          <h2>My role</h2>
          <p>{role}</p>
        </section>
      )}
      {built && (
        <section>
          <h2>What I built</h2>
          <ul>
            {built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      )}
      {outcome && (
        <section>
          <h2>Outcome</h2>
          <ul>
            {outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      {(project.liveUrl || project.repoUrl) && (
        <div className={styles.links}>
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
    </article>
  );
}
