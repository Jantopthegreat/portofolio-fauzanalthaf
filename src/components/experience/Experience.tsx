"use client";

import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  organizationExperiences,
  workExperience,
} from "./experienceData";
import styles from "./Experience.module.css";

export default function Experience() {
  const [activeOrgIndex, setActiveOrgIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const activeOrg =
    organizationExperiences[activeOrgIndex] ?? organizationExperiences[0];

  const hasValidPhoto =
    Boolean(activeOrg.photo) && !failedPhotos[activeOrg.id];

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
            <div className={styles.workColumn}>
              <h3 className={styles.columnHeading}>Work Experience</h3>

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

                  <p className={styles.plaqueMeta}>
                    {workExperience.period} · {workExperience.location}
                  </p>
                  <h4 className={styles.plaqueRole}>{workExperience.role}</h4>
                  <p className={styles.plaqueOrg}>{workExperience.company}</p>

                  <div className={styles.plaqueRule} aria-hidden="true" />

                  <p className={styles.plaqueSummary}>
                    {workExperience.summary}
                  </p>
                </div>
              </article>
            </div>

            {/* Right: Brass Key-Hook Rail + 4 Hanging Leather Tags + Photo & Details */}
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
                        onClick={() => setActiveOrgIndex(idx)}
                        className={`${styles.fobButton} ${
                          isActive ? styles.fobButtonActive : ""
                        }`}
                      >
                        <span className={styles.fobRing} aria-hidden="true" />
                        <span className={styles.fobBody}>
                          <span className={styles.fobRivet} aria-hidden="true" />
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
                              Organization Photo
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={styles.trayContent}>
                      <p className={styles.trayMeta}>
                        {activeOrg.period} · {activeOrg.location}
                      </p>
                      <h4 className={styles.trayTitle}>
                        {activeOrg.organization}
                      </h4>
                      <p className={styles.trayRole}>{activeOrg.role}</p>
                      <p className={styles.traySummary}>{activeOrg.summary}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
