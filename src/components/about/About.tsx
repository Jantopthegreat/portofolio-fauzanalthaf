import Image from "next/image";
import styles from "./About.module.css";

export default function About() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-headline"
    >
      <div className={styles.paper}>
        <header className={styles.newspaperHeader}>
          <div className={styles.masthead}>The Jakarta Times</div>

          <div className={styles.headerRule} />

          <div className={styles.editionMeta}>
            <span>VOL. 1 — No. 001</span>
            <span className={styles.editionDate}>
              TUESDAY, NOVEMBER 24, 2026
            </span>
            <span className={styles.editionPrice}>FREE</span>
          </div>

          <div className={styles.headerRule} />

          <div className={styles.headlineDivider} aria-hidden="true">
            <span />
            <span />
          </div>

          <h1 id="about-headline" className={styles.headline}>
            <span>FRESH GRADUATE WITH </span>
            <span>4 LIVE WEBSITES & 5 AI/ML PROJECT</span>
          </h1>
        </header>

        <div className={styles.article}>
          <figure className={styles.portrait}>
            <Image
              src="/images/about/pasfoto.png"
              alt="Portrait of Fauzan Althaf Rianto"
              width={900}
              height={1200}
              priority={false}
              className={styles.portraitImage}
              sizes="(max-width: 760px) 100vw, 38vw"
            />
          </figure>

          <div className={styles.articleCopy}>
            <h2 className={styles.articleTitle}>Meet Fauzan Althaf Rianto</h2>

            <p>
              I&apos;m a Software Engineer, AI/ML Engineer, and Researcher with
              a degree in Information Technology from Universitas Muhammadiyah
              Yogyakarta, graduating Cum Laude with a GPA of 3.56/4.00. As a
              Co-Founder of Dhurva Tech, I work at the intersection of software
              engineering, artificial intelligence, and business needs, turning
              complex problems into practical digital solutions.
            </p>

            <p>
              My experience spans end-to-end software development, predictive
              modeling, NLP, Generative AI, and Computer Vision research. From
              developing a healthcare AI application supporting over 100 patient
              records to achieving 97.80% accuracy in NLP-based comment
              detection, I focus on building technology that delivers measurable
              results. My expertise is backed by national and international
              certifications and research accepted for presentation at IEEE
              IoTaIS 2026.
            </p>

            <div className={styles.education}>
              <h3>Education</h3>
              <p className={styles.university}>
                Universitas Muhammadiyah Yogyakarta
              </p>
              <p>Bachelor of Information Technology</p>
              <p>Data Science specialization · Sep 2022–Sep 2026</p>
              <p className={styles.gpa}>Cum Laude · GPA 3.56 / 4.00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
