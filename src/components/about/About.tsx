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
            <span>FRESH GRADUATE WITH</span>
            <span>4 LIVE WEBSITES &amp; 2 AI/ML</span>
            <span>PROJECTS</span>
          </h1>
        </header>

        <div className={styles.article}>
<<<<<<< HEAD
          <figure className={styles.portrait}>
            <Image
              src="/images/about/pasfoto.png"
              alt="Portrait of Fauzan Althaf Rian"
              width={900}
              height={1200}
              priority={false}
              className={styles.portraitImage}
              sizes="(max-width: 760px) 100vw, 38vw"
            />
          </figure>

=======
>>>>>>> feat/about
          <div className={styles.articleCopy}>
            <h2 className={styles.articleTitle}>Meet Fauzan Althaf Rianto</h2>

            <p>
              I&apos;m Fauzan Althaf Rianto, an Information Technology graduate
              from Universitas Muhammadiyah Yogyakarta with a strong interest in
              building digital products that solve real-world problems.
            </p>

            <p>
              Through client projects and professional experience, I&apos;ve
              worked across frontend and backend development, building web
              applications, APIs, database systems, and solutions integrated
              with AI and machine learning.
            </p>

            <p>
              I enjoy turning ideas and requirements into reliable,
              user-friendly products — from planning and development to
              deployment.
            </p>

            <div className={styles.education}>
              <h3>Education</h3>
              <p className={styles.university}>
                Universitas Muhammadiyah Yogyakarta
              </p>
              <p>Bachelor of Information Technology</p>
              <p className={styles.gpa}>GPA: 3.56 / 4.00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
