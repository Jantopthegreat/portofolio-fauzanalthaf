"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "./projectData";
import styles from "./ProjectDetail.module.css";

type ProjectDetailProps = {
  project: Project;
  projectIndex: number;
  totalProjects: number;
  onBack: () => void;
  onPreviousProject: () => void;
  onNextProject: () => void;
};

export default function ProjectDetail({
  project,
  projectIndex,
  totalProjects,
  onBack,
  onPreviousProject,
  onNextProject,
}: ProjectDetailProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const slideCount = project.gallery.length;
  const hasMultipleSlides = slideCount > 1;

  const showPrevious = useCallback(() => {
    if (slideCount < 2) return;
    setActiveSlide((current) => (current - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const showNext = useCallback(() => {
    if (slideCount < 2) return;
    setActiveSlide((current) => (current + 1) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onBack();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onBack, showPrevious, showNext]);

  const activeImage = project.gallery[activeSlide];
  const imageSrc = activeImage ? activeImage.src : project.coverImage;
  const imageAlt = activeImage
    ? activeImage.alt || `${project.name} — ${activeImage.title}`
    : `${project.name} cover artwork`;
  const slideKey = `${project.slug}-${activeSlide}`;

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
    <div className={styles.detailWrapper}>
      <div className={styles.topBar}>
        <button className={styles.backButton} type="button" onClick={onBack}>
          <ArrowLeft size={16} className={styles.backIcon} aria-hidden="true" />
          <span>Back to Selected Projects</span>
        </button>

        <div
          className={styles.projectSwitcher}
          aria-label="Browse selected projects"
        >
          <button
            type="button"
            className={styles.projectNavButton}
            onClick={onPreviousProject}
            aria-label="Previous project"
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className={styles.projectCounter}>
            {String(projectIndex + 1).padStart(2, "0")} /{" "}
            {String(totalProjects).padStart(2, "0")}
          </span>
          <button
            type="button"
            className={styles.projectNavButton}
            onClick={onNextProject}
            aria-label="Next project"
          >
            <span>Next</span>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <article className={styles.projectRow}>
        <div className={styles.galleryColumn}>
          <div
            className={styles.gallery}
            aria-label={`${project.name} project gallery`}
            onPointerDown={hasMultipleSlides ? handlePointerDown : undefined}
            onPointerUp={hasMultipleSlides ? handlePointerUp : undefined}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
          >
            <div className={styles.galleryCanvas}>
              {imageSrc && !failedSlides[slideKey] ? (
                <div className={styles.imageSlide}>
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 960px) 92vw, 48vw"
                    className={styles.detailImage}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({
                        ...prev,
                        [slideKey]: true,
                      }))
                    }
                  />
                </div>
              ) : (
                <div className={styles.screenshotPlaceholder}>
                  <strong>{project.name}</strong>
                  <span>Image unavailable</span>
                </div>
              )}
            </div>

            {hasMultipleSlides && (
              <>
                <button
                  className={`${styles.galleryArrow} ${styles.previous}`}
                  type="button"
                  onClick={showPrevious}
                  aria-label={`Previous ${project.name} image`}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  className={`${styles.galleryArrow} ${styles.next}`}
                  type="button"
                  onClick={showNext}
                  aria-label={`Next ${project.name} image`}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {hasMultipleSlides && (
            <div
              className={styles.plateRail}
              role="tablist"
              aria-label="Gallery views"
            >
              {project.gallery.map((item, idx) => (
                <button
                  key={`${project.slug}-view-${item.title}`}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`${styles.plateTab} ${
                    activeSlide === idx ? styles.plateTabActive : ""
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.projectInfo}>
          <div>
            <div className={styles.projectHeading}>
              <h2 id="project-detail-title">{project.name}</h2>
              <h3>{project.subtitle}</h3>
            </div>

            <div className={styles.hairlineRule} aria-hidden="true" />

            <div className={styles.projectDescription}>
              <h4 className={styles.sectionLabel}>About the Project</h4>
              <p className={styles.prose}>{project.description}</p>
              {project.detail && (
                <p className={styles.detailProse}>{project.detail}</p>
              )}
            </div>
          </div>

          <dl className={styles.specList}>
            <div className={styles.specItem}>
              <dt className={styles.specTerm}>Role</dt>
              <dd className={styles.specValue}>{project.role}</dd>
            </div>
            <div className={styles.specItem}>
              <dt className={styles.specTerm}>Status</dt>
              <dd className={styles.specValue}>{project.status}</dd>
            </div>
            <div className={styles.specItem}>
              <dt className={styles.specTerm}>Category</dt>
              <dd className={styles.specValue}>{project.category}</dd>
            </div>
            {project.year && (
              <div className={styles.specItem}>
                <dt className={styles.specTerm}>Year</dt>
                <dd className={styles.specValue}>{project.year}</dd>
              </div>
            )}
            {project.liveUrl && (
              <div className={styles.specItem}>
                <dt className={styles.specTerm}>Website</dt>
                <dd className={styles.specValue}>
                  <a
                    className={styles.liveLink}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit the ${project.name} website`}
                  >
                    Visit website <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
            <div className={`${styles.specItem} ${styles.specItemFull}`}>
              <dt className={styles.specTerm}>Tech Stack</dt>
              <dd className={styles.specValue}>
                {project.techStack.join(" · ")}
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  );
}
