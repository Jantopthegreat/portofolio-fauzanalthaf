import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

const mobileDirectory = [
  { label: "About Me", href: "#about" },
  { label: "Selected Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  return (
    <section
      className={styles.hero}
      id="home"
      aria-label="Fauzan's portfolio introduction"
    >
      {/* One 16:9 photograph. All candlelight layers are aligned to this canvas. */}
      <div className={styles.scene}>
        <Image
          src="/images/hero/gallery-desktop.webp"
          alt="Fauzan Althaf in a vintage gallery"
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.background}
        />

        <div className={styles.vignette} aria-hidden="true" />

        {/* These restrained light fields share --candle-level, so they flicker together. */}
        <div className={styles.wallLight} aria-hidden="true" />
        <div className={styles.objectLight} aria-hidden="true" />
        <div className={styles.tableLight} aria-hidden="true" />

        {/* Metallic highlights */}
        <div className={styles.ornamentShimmer} aria-hidden="true">
          <span className={`${styles.glint} ${styles.glintGoblet}`} />
          <span className={`${styles.glint} ${styles.glintBird}`} />
          <span className={`${styles.glint} ${styles.glintCandle}`} />
        </div>

        {/* Traveling light on the three picture frames */}
        <div
          className={`${styles.frameRunner} ${styles.portraitFrameRunner}`}
        />
        <div
          className={`${styles.frameRunner} ${styles.certificateFrameRunner}`}
        />
        <div className={`${styles.frameRunner} ${styles.projectFrameRunner}`} />
        {/* Volumetric candle light beam */}
        <div className={styles.candleBeam} aria-hidden="true">
          <span className={styles.beamTexture} />
          <span className={styles.beamCore} />
        </div>

        {/* The flame is separate from the photograph and sits directly on the wick. */}
        <div className={styles.flameAura} aria-hidden="true" />
        <div className={styles.flame} aria-hidden="true">
          <svg
            className={styles.flameShape}
            viewBox="0 0 64 100"
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="candleOuter" cx="50%" cy="66%" r="62%">
                <stop offset="0%" stopColor="#fff9df" />
                <stop offset="24%" stopColor="#ffe7a8" />
                <stop offset="55%" stopColor="#ffb64f" />
                <stop offset="82%" stopColor="#f8792b" />
                <stop offset="100%" stopColor="#f8792b" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="candleCore" cx="50%" cy="62%" r="58%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#fff4ce" />
                <stop offset="100%" stopColor="#ffe39a" stopOpacity="0" />
              </radialGradient>
              <filter
                id="beamDistortion"
                x="-30%"
                y="-20%"
                width="160%"
                height="140%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.015 0.045"
                  numOctaves="3"
                  seed="12"
                  result="noise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="4s"
                    values="0.015 0.045;0.022 0.07;0.012 0.035;0.019 0.06;0.015 0.045"
                    repeatCount="indefinite"
                  />
                </feTurbulence>

                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="18"
                  xChannelSelector="R"
                  yChannelSelector="G"
                >
                  <animate
                    attributeName="scale"
                    dur="3.8s"
                    values="12;20;15;24;12"
                    repeatCount="indefinite"
                  />
                </feDisplacementMap>
              </filter>
            </defs>

            <g filter="url(#candleTexture)">
              <path
                className={styles.flameOuter}
                d="M32 2 C28 16 15 31 16 52 C17 72 24 89 32 98 C41 89 48 73 48 54 C49 34 37 15 32 2Z"
                fill="url(#candleOuter)"
              />

              <path
                className={styles.flameCore}
                d="M32 39 C27 51 26 66 32 84 C39 67 38 52 32 39Z"
                fill="url(#candleCore)"
              />
            </g>
          </svg>
        </div>

        {/* Interactive picture frames */}
        <div className={styles.frameHotspots}>
          {/* About Me */}
          <a
            href="#about"
            className={`${styles.frameLink} ${styles.portraitLink}`}
            aria-label="Explore About Me"
          >
            <span className={styles.frameHint}>ABOUT ME ↗</span>
          </a>

          {/* Certifications */}
          <a
            href="#certifications"
            className={`${styles.frameLink} ${styles.certificateLink}`}
            aria-label="Explore Certifications"
          >
            <span className={styles.frameHint}>CERTIFICATIONS ↗</span>
          </a>

          {/* Projects */}
          <a
            href="#projects"
            className={`${styles.frameLink} ${styles.projectLink}`}
            aria-label="Explore Selected Projects"
          >
            <span className={styles.frameHint}>PROJECTS ↗</span>
          </a>
        </div>
      </div>

      {/* Desktop floating signature */}
      <div className={styles.signature}>Fauzan Althaf Rianto</div>

      {/* Tablet & Mobile editorial gallery plinth below the uncropped 16:9 scene */}
      <div className={styles.mobilePlinth}>
        <div className={styles.mobileIdentity}>
          <p className={styles.mobileSignature}>Fauzan Althaf Rianto</p>
          <p className={styles.mobileRole}>
            Full-Stack Web Developer &amp; Applied AI/ML Engineer
          </p>
        </div>

        <nav
          className={styles.mobileDirectory}
          aria-label="Portfolio sections"
        >
          {mobileDirectory.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.mobileDirectoryLink}
            >
              <span>{item.label}</span>
              <ArrowRight
                size={15}
                className={styles.mobileDirectoryArrow}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
