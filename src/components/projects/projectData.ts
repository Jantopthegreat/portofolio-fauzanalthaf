import type { StaticImageData } from "next/image";
import baliCakrawalaCover from "@/assets/images/cakrawala_brand_cover_1795704376397.jpg";
import judiJadiRugiCover from "@/assets/images/judijadirugi_brand_cover_1795704378045.jpg";
import myuniresCover from "@/assets/images/myunires_brand_cover_1795704378165.jpg";

export type ProjectGalleryImage = {
  title: string;
  src?: string | StaticImageData;
  alt?: string;
};

export type ProjectScope = "web" | "ai";

export type Project = {
  slug: string;
  name: string;
  category: string;
  discipline: string;
  scope: ProjectScope;
  year: string;
  role: string;
  coverImage: string | StaticImageData;
  techStack: string[];
  description: string;
  detail?: string;
  gallery: ProjectGalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "haloina",
    name: "HaloIna",
    category: "Post-partum Depression Detection System",
    discipline: "AI & Machine Learning",
    scope: "ai",
    year: "2025",
    role: "Full-Stack & ML Developer",
    coverImage: "/images/projects/haloina/haloina-cover.webp",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Machine Learning",
      "Google Maps API",
    ],
    description:
      "A web-based screening platform designed to help identify potential postpartum depression symptoms through a machine-learning assessment. The platform also helps users locate nearby community health centers for further support.",
    detail:
      "The model achieved an average ROC-AUC of 0.85 after hyperparameter optimization, and the platform has been used by more than 100 mothers.",
    gallery: [
      {
        title: "Product Overview",
        src: "/images/projects/haloina/haloina1.png",
        alt: "HaloIna landing page for postpartum mental health screening",
      },
      {
        title: "Consultation & Midwife Support",
        src: "/images/projects/haloina/haloina3.png",
        alt: "HaloIna midwife consultation and support section",
      },
    ],
  },
  {
    slug: "myunires",
    name: "MyUnires",
    category: "University Student Residence Management System",
    discipline: "Web Platforms",
    scope: "web",
    year: "2025",
    role: "Full-Stack Developer",
    coverImage: myuniresCover,
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "Prisma ORM",
      "MySQL",
    ],
    description:
      "A student residence management platform for Universitas Muhammadiyah Yogyakarta, built to support connected workflows for residents and administrators through a role-based system.",
    detail:
      "Developed collaboratively by a four-person team, with four role-based workflows.",
    gallery: [
      { title: "Platform Overview" },
      { title: "Role-based Dashboard" },
      { title: "Residence Workflow" },
    ],
  },
  {
    slug: "bali-cakrawala-geos",
    name: "Bali Cakrawala Geos",
    category: "Company Profile, Services & Product Catalog",
    discipline: "Web Platforms",
    scope: "web",
    year: "2025",
    role: "Full-Stack Web Developer",
    coverImage: baliCakrawalaCover,
    techStack: ["Laravel 12", "PHP", "Blade", "Vite", "SQLite"],
    description:
      "A company website presenting business information, services, and product offerings. It includes an admin dashboard so the team can manage website content and maintain the product catalog.",
    gallery: [
      { title: "Website Overview" },
      { title: "Services & Products" },
      { title: "Admin Dashboard" },
    ],
  },
  {
    slug: "judijadirugi",
    name: "JudiJadiRugi",
    category: "YouTube Comment Detection & Human-in-the-Loop Review",
    discipline: "AI & Machine Learning",
    scope: "ai",
    year: "2025",
    role: "ML & Backend Engineer",
    coverImage: judiJadiRugiCover,
    techStack: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Logistic Regression",
      "TF-IDF",
      "YouTube API",
    ],
    description:
      "A web-based system for detecting YouTube comments that contain gambling-link promotion. It combines text classification with a human-in-the-loop review process so users can evaluate model predictions and support ongoing improvement.",
    detail:
      "The Logistic Regression model achieved 97.85% accuracy on the research dataset.",
    gallery: [
      {
        title: "System Overview",
        src: "/assets/aistudio/image_6595af86.png",
        alt: "JudiJadiRugi desktop and mobile interface overview",
      },
      { title: "Comment Detection" },
      { title: "Human Review Queue" },
    ],
  },
];
