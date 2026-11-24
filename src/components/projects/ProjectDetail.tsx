"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import type { Project } from "./projectData";
import styles from "./ProjectDetail.module.css";

type ProjectDetailProps = {
  project: Project;
  onBack: () => void;
};

export default function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + project.gallery.length) % project.gallery.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % project.gallery.length);
  };

  const activeImage = project.gallery[activeSlide];

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) showNext();
      else showPrevious();
    }
  };

  return (
    <section className={styles.section} id="projects" aria-labelledby="project-detail-title">
      <div className={styles.topRule} />
      <button className={styles.backButton} type="button" onClick={onBack}>
        <span aria-hidden="true">←</span> ALL PROJECTS
      </button>

      <article className={styles.projectRow}>
        <div
          className={styles.gallery}
          aria-label={`${project.name} project gallery`}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
        >
          <div className={styles.galleryCanvas}>
            {activeImage?.src ? (
              <div className={styles.imageSlide}>
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt || `${project.name} — ${activeImage.title}`}
                  fill
                  sizes="(max-width: 900px) 92vw, 48vw"
                  className={styles.detailImage}
                  draggable={false}
                />
              </div>
            ) : (
              <div className={styles.albumArtwork}>
                <div className={styles.artworkTopline}>
                  <span>PROJECT ARCHIVE</span>
                  <span>{String(activeSlide + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}</span>
                </div>
                <div className={styles.artworkCenter}>
                  <span className={styles.artworkEyebrow}>SELECTED WORK</span>
                  <strong>{project.name}</strong>
                  <span className={styles.artworkSlide}>{activeImage?.title || "Project Preview"}</span>
                </div>
                <div className={styles.artworkBottomline}>
                  <span>FAUZAN ALTHAF RIANTO</span>
                  <span>{project.slug.toUpperCase()}</span>
                </div>
              </div>
            )}
          </div>

          <button
            className={`${styles.galleryArrow} ${styles.previous}`}
            type="button"
            onClick={showPrevious}
            aria-label={`Previous ${project.name} image`}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className={`${styles.galleryArrow} ${styles.next}`}
            type="button"
            onClick={showNext}
            aria-label={`Next ${project.name} image`}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className={styles.projectInfo}>
          <div className={styles.projectHeading}>
            <h2 id="project-detail-title">{project.name}</h2>
            <h3>{project.category}</h3>
          </div>

          <div className={styles.projectDescription}>
            <h4>Tech Stack</h4>
            <p className={styles.techStack}>{project.techStack.join(" · ")}</p>

            <h4>About the Project</h4>
            <p>{project.description}</p>
            {project.detail && <p className={styles.projectDetail}>{project.detail}</p>}
          </div>
        </div>
      </article>
    </section>
  );
}
