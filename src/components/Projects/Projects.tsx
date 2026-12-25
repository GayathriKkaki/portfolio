import { projects } from "@/data/profile";
import Section from "../Section/Section";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.scss";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work" soft>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
