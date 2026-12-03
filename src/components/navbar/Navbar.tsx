"use client";

import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const leftLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
];

const rightLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ""}`}
    >
      <nav className={styles.inner} aria-label="Primary navigation">
        <div className={`${styles.navGroupLeft} ${styles.mobileHidden}`}>
          {leftLinks.map((link) => (
            <a key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#home"
          className={styles.brandLink}
          aria-label="Fauzan Althaf Rianto — Home"
        >
          <span className={styles.brandLine}>Fauzan Althaf</span>
          <span className={styles.brandLine}>Rianto</span>
        </a>

        <div className={`${styles.navGroupRight} ${styles.mobileHidden}`}>
          {rightLinks.map((link) => (
            <a key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </div>

        <div className={styles.mobileRow}>
          {[...leftLinks, ...rightLinks].map((link) => (
            <a
              key={`mobile-${link.label}`}
              href={link.href}
              className={styles.navLink}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
