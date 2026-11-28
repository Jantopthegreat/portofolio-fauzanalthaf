"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { organizationExperiences, workExperiences } from "./experienceData";
import styles from "./Experience.module.css";

export default function Experience() {
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const workCount = workExperiences.length;
  const [activeOrgIndex, setActiveOrgIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const activeOrg =
    organizationExperiences[activeOrgIndex] ?? organizationExperiences[0];

  const hasValidPhoto =
    activeOrg?.photo && !failedPhotos[activeOrg.id];

  const stepWork = (offset: number) => {
    setActiveWorkIndex((index) => (index + offset + workCount) % workCount);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.section}
        id="experience"
        aria-labelledby="experience-heading"
      >
        <div className={styles.cabinet}>
          <header className={styles.header}>
            <h2 id="experience-heading" className={styles.sectionTitle}>
              Experience
            </h2>
          </header>

          <div className={styles.layout}>
            {/* Left: Mounted Brass-Framed Work Experience Plaque */}
            <div
              className={styles.workColumn}
              role="group"
              aria-roledescription="carousel"
              aria-labelledby="work-experience-heading"
            >
              <h3 id="work-experience-heading" className={styles.columnHeading}>
                Work Experience
              </h3>

              <article className={styles.brassBevel}>
                <div className={styles.plaqueBody}>
                  <span
                    className={`${styles.screw} ${styles.screwTL}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`${styles.screw} ${styles.screwTR}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`${styles.screw} ${styles.screwBL}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`${styles.screw} ${styles.screwBR}`}
                    aria-hidden="true"
                  />

                  <div
                    id="work-experience-slides"
                    className={styles.workSlides}
                    aria-live="polite"
                  >
                    {workExperiences.map((entry, index) => {
                      const isActive = activeWorkIndex === index;

                      return (
                        <motion.div
                          key={entry.company}
                          className={styles.workSlide}
                          role="group"
                          aria-roledescription="slide"
                          aria-label={`${index + 1} of ${workCount}`}
                          aria-hidden={!isActive}
                          inert={!isActive}
                          initial={false}
                          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 6 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p className={styles.plaqueMeta}>
                            {entry.period} · {entry.location}
                          </p>
                          <h4 className={styles.plaqueRole}>{entry.role}</h4>
                          <p className={styles.plaqueOrg}>{entry.company}</p>
                          <div className={styles.plaqueRule} aria-hidden="true" />
                          <p className={styles.plaqueSummary}>{entry.summary}</p>
                          <p className={styles.plaqueSummary}>{entry.detail}</p>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className={styles.workControls}>
                    <button
                      type="button"
                      className={styles.workNavButton}
                      aria-label="Previous work experience"
                      aria-controls="work-experience-slides"
                      onClick={() => stepWork(-1)}
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>

                    <div
                      className={styles.workPagination}
                      role="group"
                      aria-label="Choose work experience"
                    >
                      {workExperiences.map((entry, index) => (
                        <button
                          key={entry.company}
                          type="button"
                          className={styles.workPageButton}
                          aria-label={entry.company}
                          aria-pressed={activeWorkIndex === index}
                          aria-controls="work-experience-slides"
                          onClick={() => setActiveWorkIndex(index)}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className={styles.workNavButton}
                      aria-label="Next work experience"
                      aria-controls="work-experience-slides"
                      onClick={() => stepWork(1)}
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Right: Leather tags and organization details */}
            <div className={styles.orgColumn}>
              <h3 className={styles.columnHeading}>Organization Experience</h3>

              <div className={styles.keyRack}>
                <div className={styles.brassRod} aria-hidden="true" />

                <div
                  className={styles.fobGrid}
                  role="tablist"
                  aria-label="Select organization"
                >
                  {organizationExperiences.map((entry, idx) => {
                    const isActive = idx === activeOrgIndex;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`${entry.role}, ${entry.organization}, ${entry.period}`}
                        onClick={() => setActiveOrgIndex(idx)}
                        className={`${styles.fobButton} ${
                          isActive ? styles.fobButtonActive : ""
                        }`}
                      >
                        <span className={styles.fobRing} aria-hidden="true" />
                        <span className={styles.fobBody}>
                          <span className={styles.fobRivet} aria-hidden="true" />
                          <span className={styles.fobRole}>{entry.role}</span>
                          <span className={styles.fobOrgName}>
                            {entry.organization}
                          </span>
                          <span className={styles.fobYears}>{entry.period}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.velvetTray} role="tabpanel">
                <AnimatePresence initial={false} mode="wait">
                  {activeOrg && (
                    <motion.div
                      key={activeOrg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.trayGrid}
                    >
                      <div className={styles.photoMat}>
                        <div className={styles.photoInner}>
                          {hasValidPhoto && activeOrg.photo ? (
                            <Image
                              src={activeOrg.photo}
                              alt={
                                activeOrg.photoAlt ||
                                `${activeOrg.organization} photo`
                              }
                              fill
                              sizes="(max-width: 720px) 85vw, 24vw"
                              className={styles.orgPhoto}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedPhotos((prev) => ({
                                  ...prev,
                                  [activeOrg.id]: true,
                                }))
                              }
                            />
                          ) : (
                            <div className={styles.photoPlaceholder}>
                              <ImageIcon size={22} aria-hidden="true" />
                              <span className={styles.photoPlaceholderLabel}>
                                Photo unavailable
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className={styles.trayContent}>
                        <h4 className={styles.trayTitle}>{activeOrg.role}</h4>
                        <p className={styles.trayOrg}>
                          {activeOrg.organization}
                        </p>
                        <p className={styles.trayMeta}>
                          {activeOrg.period} · {activeOrg.location}
                        </p>
                        <p className={styles.traySummary}>{activeOrg.summary}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
