"use client";

import { useState } from "react";
import Image from "next/image";
import ProjectDetail from "./ProjectDetail";
import { projects, type Project } from "./projectData";
import styles from "./Projects.module.css";

const coverThemes: Record<string, string> = {
  haloina: styles.coverHaloIna,
  myunires: styles.coverMyUnires,
  "bali-cakrawala-geos": styles.coverBali,
  judijadirugi: styles.coverJudiJadiRugi,
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  if (selectedProject) {
    return (
      <ProjectDetail
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <section
      className={styles.section}
      id="projects"
      aria-labelledby="projects-title"
    >
      <header className={styles.sectionHeader}>
        <h2 id="projects-title">"Selected Projects"</h2>
      </header>

      <div className={styles.projectGrid}>
        {projects.map((project, index) => (
          <button
            className={styles.projectCard}
            key={project.slug}
            type="button"
            onClick={() => setSelectedProject(project)}
            aria-label={`View details for ${project.name}`}
          >
            <span
              className={`${styles.projectCover} ${coverThemes[project.slug]}`}
            >
              {project.coverImage ? (
                <Image
                  src={project.coverImage}
                  alt={`${project.name} project cover`}
                  fill
                  sizes="(max-width: 540px) 125vw, (max-width: 1050px) 110vw, 60vw"
                  className={styles.coverImage}
                />
              ) : (
                <>
                  <span className={styles.coverTopline}>
                    <span>FAUZAN ALTHAF RIANTO</span>
                    <span>0{index + 1}</span>
                  </span>
                  <span className={styles.coverArtwork}>
                    <span className={styles.coverEyebrow}>SELECTED WORK</span>
                    <strong>{project.name}</strong>
                    <span className={styles.coverCategory}>
                      {project.category}
                    </span>
                  </span>
                  <span className={styles.coverBottomline}>
                    <span>PROJECT ARCHIVE</span>
                    <span>VIEW PROJECT ↗</span>
                  </span>
                </>
              )}
            </span>

            <span className={styles.cardCaption}>
              <span className={styles.projectName}>{project.name}</span>
              <span className={styles.projectCategory}>{project.category}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
