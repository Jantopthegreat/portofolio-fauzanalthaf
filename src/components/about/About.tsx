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
            <span>ENGINEERING</span>
            <span>INTELLIGENCE.</span>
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
              I&apos;m a software engineer, AI/ML engineer, and co-founder of
              Dhurva Tech. I coordinated a four-person team that delivered three
              client web applications from requirements to production.
            </p>

            <p>
              My applied AI work spans predictive modeling, natural language
              processing, generative AI, and computer vision research. For
              HaloIna, I benchmarked six classifiers and integrated the selected
              model into a live postpartum depression screening workflow.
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
