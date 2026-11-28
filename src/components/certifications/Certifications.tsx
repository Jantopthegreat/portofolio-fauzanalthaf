"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, Minus, Plus, X } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { certifications, type CertificateImage } from "./certificationData";
import styles from "./Certifications.module.css";

const minZoom = 1;
const maxZoom = 3;
const zoomStep = 0.5;

export default function Certifications() {
  const [selected, setSelected] = useState<{
    title: string;
    image: CertificateImage;
  } | null>(null);
  const [zoom, setZoom] = useState(minZoom);
  const [failedPreviews, setFailedPreviews] = useState<string[]>([]);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (selected && viewer && !viewer.open) {
      viewer.showModal();
      closeRef.current?.focus();
    }
  }, [selected]);

  return (
    <section
      id="certifications"
      className={styles.section}
      aria-labelledby="certifications-heading"
    >
      <div className={styles.inner}>
        <header className={styles.sectionHeader}>
          <h2 id="certifications-heading" className={styles.sectionTitle}>
            Certifications
          </h2>
          <p className={styles.subtitle}>
            Recognized expertise. A commitment to continuous growth.
          </p>
        </header>

        <MotionConfig reducedMotion="user">
          <div className={styles.gallery}>
            {certifications.map((credential, index) => {
              const image = failedPreviews.includes(credential.id)
                ? undefined
                : credential.image;

              return (
                <motion.article
                  key={credential.id}
                  className={styles.credential}
                  aria-labelledby={credential.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.46,
                    delay: index * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div
                    className={styles.mount}
                    style={
                      credential.image &&
                      ({
                        "--certificate-ratio":
                          credential.image.width / credential.image.height,
                      } as CSSProperties)
                    }
                  >
                    <div className={styles.frame}>
                      <div className={styles.mat}>
                        <div className={styles.glass}>
                          {image ? (
                            <Image
                              src={image.src}
                              width={image.width}
                              height={image.height}
                              alt=""
                              unoptimized
                              className={styles.previewImage}
                              onError={() =>
                                setFailedPreviews((previous) => [
                                  ...previous,
                                  credential.id,
                                ])
                              }
                            />
                          ) : (
                            <p className={styles.placeholder}>
                              Certificate image unavailable
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    {image && (
                      <button
                        type="button"
                        className={styles.preview}
                        aria-haspopup="dialog"
                        aria-label={"View certificate for " + credential.title}
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget;
                          setZoom(minZoom);
                          setSelected({ title: credential.title, image });
                        }}
                      >
                        <Maximize2 size={15} aria-hidden="true" />
                        View certificate
                      </button>
                    )}
                  </div>

                  <div className={styles.caption}>
                    <p className={styles.recognition}>
                      {credential.recognition}
                    </p>
                    <h3 id={credential.id} className={styles.credentialTitle}>
                      {credential.title}
                    </h3>
                    <p className={styles.issuer}>{credential.issuer}</p>
                    <dl className={styles.dates}>
                      <div>
                        <dt>Issued</dt>
                        <dd>
                          <time dateTime={credential.issued.dateTime}>
                            {credential.issued.label}
                          </time>
                        </dd>
                      </div>
                      {credential.validUntil && (
                        <div>
                          <dt>Expires</dt>
                          <dd>
                            <time dateTime={credential.validUntil.dateTime}>
                              {credential.validUntil.label}
                            </time>
                          </dd>
                        </div>
                      )}
                    </dl>
                    <p className={styles.description}>
                      {credential.description}
                    </p>
                    {credential.verificationUrl && (
                      <a
                        href={credential.verificationUrl}
                        className={styles.verificationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Credential verification portal
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </MotionConfig>
      </div>

      {selected && (
        <dialog
          ref={viewerRef}
          className={styles.viewer}
          aria-labelledby="certificate-viewer-title"
          onClose={() => {
            setSelected(null);
            triggerRef.current?.focus({ preventScroll: true });
          }}
          onPointerDown={(event) => {
            pressedBackdrop.current = event.target === event.currentTarget;
          }}
          onClick={(event) => {
            if (
              pressedBackdrop.current &&
              event.target === event.currentTarget
            ) {
              event.currentTarget.close();
            }
          }}
        >
          <div className={styles.viewerPanel}>
            <header className={styles.viewerHeader}>
              <h3 id="certificate-viewer-title" className={styles.viewerTitle}>
                {selected.title}
              </h3>
              <div className={styles.viewerActions}>
                <div
                  className={styles.zoomControls}
                  role="group"
                  aria-label="Image zoom"
                >
                  <button
                    type="button"
                    className={styles.viewerButton}
                    aria-label="Zoom out"
                    disabled={zoom === minZoom}
                    onClick={() =>
                      setZoom((value) => Math.max(minZoom, value - zoomStep))
                    }
                  >
                    <Minus size={18} aria-hidden="true" />
                  </button>
                  <span className={styles.zoomLevel} aria-live="polite">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className={styles.viewerButton}
                    aria-label="Zoom in"
                    disabled={zoom === maxZoom}
                    onClick={() =>
                      setZoom((value) => Math.min(maxZoom, value + zoomStep))
                    }
                  >
                    <Plus size={18} aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  ref={closeRef}
                  className={styles.viewerButton}
                  aria-label="Close certificate viewer"
                  onClick={() => viewerRef.current?.close()}
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              className={styles.viewerViewport}
              role="region"
              aria-label="Certificate image viewport"
              tabIndex={0}
              style={
                {
                  "--certificate-width": selected.image.width + "px",
                  "--certificate-ratio":
                    selected.image.width / selected.image.height,
                  "--zoom": zoom,
                } as CSSProperties
              }
            >
              <div className={styles.viewerStage}>
                <Image
                  {...selected.image}
                  alt={selected.image.alt}
                  className={styles.viewerImage}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
