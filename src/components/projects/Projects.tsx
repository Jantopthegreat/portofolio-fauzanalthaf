"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import ProjectDetail from "./ProjectDetail";
import { projects, type Project, type ProjectScope } from "./projectData";
import styles from "./Projects.module.css";

type FilterOption = "all" | ProjectScope;

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedIndex = useMemo(
    () => projects.findIndex((p) => p.slug === selectedSlug),
    [selectedSlug]
  );
  const selectedProject: Project | null =
    selectedIndex >= 0 ? projects[selectedIndex] : null;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.scope === activeFilter);
  }, [activeFilter]);

  const openProject = (slug: string) => {
    setSelectedSlug(slug);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const closeProject = () => {
    setSelectedSlug(null);
  };

  const handleSelectProjectIndex = (index: number) => {
    const normalized = (index + projects.length) % projects.length;
    setSelectedSlug(projects[normalized].slug);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className={styles.section}
        id="projects"
        aria-labelledby={
          selectedProject ? "project-detail-title" : "projects-title"
        }
      >
        <div className={styles.inner}>
          <AnimatePresence initial={false} mode="wait">
            {selectedProject ? (
              <motion.div
                key={`detail-${selectedProject.slug}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectDetail
                  project={selectedProject}
                  projectIndex={selectedIndex}
                  totalProjects={projects.length}
                  onBack={closeProject}
                  onPreviousProject={() =>
                    handleSelectProjectIndex(selectedIndex - 1)
                  }
                  onNextProject={() =>
                    handleSelectProjectIndex(selectedIndex + 1)
                  }
                />
              </motion.div>
            ) : (
              <motion.div
                key="projects-catalog"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <header className={styles.sectionHeader}>
                  <h2 id="projects-title" className={styles.sectionTitle}>
                    Selected Projects
                  </h2>

                  <div
                    className={styles.filterBar}
                    role="tablist"
                    aria-label="Filter selected projects"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === "all"}
                      onClick={() => setActiveFilter("all")}
                      className={`${styles.filterTab} ${
                        activeFilter === "all" ? styles.filterTabActive : ""
                      }`}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === "web"}
                      onClick={() => setActiveFilter("web")}
                      className={`${styles.filterTab} ${
                        activeFilter === "web" ? styles.filterTabActive : ""
                      }`}
                    >
                      Web Platforms
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === "ai"}
                      onClick={() => setActiveFilter("ai")}
                      className={`${styles.filterTab} ${
                        activeFilter === "ai" ? styles.filterTabActive : ""
                      }`}
                    >
                      AI &amp; Machine Learning
                    </button>
                  </div>
                </header>

                <div className={styles.projectGrid}>
                  {filteredProjects.map((project) => {
                    const hasFailed = Boolean(failedImages[project.slug]);

                    return (
                      <button
                        className={styles.projectCard}
                        key={project.slug}
                        type="button"
                        onClick={() => openProject(project.slug)}
                        aria-label={`View details for ${project.name}`}
                      >
                        <span className={styles.vinylStage}>
                          <span className={styles.vinylDisc} aria-hidden="true">
                            <span className={styles.vinylLabel} />
                          </span>

                          <span className={styles.lpSleeve}>
                            {!hasFailed ? (
                              <Image
                                src={project.coverImage}
                                alt={`${project.name} cover artwork`}
                                fill
                                sizes="(max-width: 640px) 84vw, (max-width: 1150px) 40vw, 20vw"
                                className={styles.coverImage}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [project.slug]: true,
                                  }))
                                }
                              />
                            ) : (
                              <span className={styles.coverFallback} />
                            )}
                            <span
                              className={styles.sleeveLighting}
                              aria-hidden="true"
                            />
                          </span>
                        </span>

                        <span className={styles.cardCaption}>
                          <span className={styles.projectName}>{project.name}</span>
                          <span className={styles.projectCategory}>
                            {project.subtitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
