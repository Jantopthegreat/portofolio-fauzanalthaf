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
  subtitle: string;
  category: string;
  scope: ProjectScope;
  year?: string;
  role: string;
  coverImage: string | StaticImageData;
  techStack: string[];
  description: string;
  detail?: string;
  gallery: ProjectGalleryImage[];
} & (
  | { status: "Released"; liveUrl: string }
  | { status: "Unreleased"; liveUrl?: never }
);

export const projects: Project[] = [
  {
    slug: "haloina",
    name: "HaloIna",
    subtitle: "Postpartum Depression Risk Screening",
    category: "AI & Machine Learning",
    scope: "ai",
    status: "Released",
    year: "2025",
    role: "Full-Stack & ML Developer",
    coverImage: "/images/projects/haloina/haloina-cover.webp",
    liveUrl: "https://haloina.life",
    techStack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "MySQL",
      "Prisma ORM",
      "Google Maps API",
      "Ubuntu VPS",
      "Nginx",
      "Uvicorn",
      "Joblib",
    ],
   description:
  "An AI-powered healthcare web application designed to support early screening of postpartum depression through machine learning. HaloIna provides dedicated workflows for patients, midwives, and super admins, with Google Maps integration to help patients locate nearby community health centers.",

  detail:
  "Developed an end-to-end machine learning pipeline using 3,000+ Indonesia Family Life Survey (IFLS) records, incorporating data preprocessing, feature engineering, SHAP-based feature selection, and Borderline-SMOTE to address class imbalance. Benchmarked six classification algorithms: Logistic Regression, Random Forest, XGBoost, CatBoost, K-Nearest Neighbors (KNN), and Support Vector Machine (SVM). Applied Stratified 5-Fold Cross-Validation, Optuna-based hyperparameter tuning, and threshold optimization, selecting Logistic Regression with a mean ROC-AUC of 0.856. Integrated the selected model through FastAPI into a full-stack application using React, TypeScript, MySQL, and Prisma ORM. Deployed the system on an Ubuntu VPS using Nginx and Uvicorn, supporting screening for more than 100 maternal records.",
  gallery: [
      {
        title: "Product Overview",
        src: "/images/projects/haloina/haloina1.webp",
        alt: "HaloIna landing page for postpartum mental health screening",
      },
      {
        title: "Consultation & Midwife Support",
        src: "/images/projects/haloina/haloina3.webp",
        alt: "HaloIna midwife consultation and support section",
      },
      {
        title: "Patient Dashboard",
        src: "/images/projects/haloina/haloina2.webp",
        alt: "HaloIna patient dashboard for mental health tracking",
      },
            {
        title: "Patient Dashboard",
        src: "/images/projects/haloina/haloina4.webp",
        alt: "Nearest Puskesmas",
      },
    ],
  },
  {
    slug: "bali-cakrawala-geos",
    name: "Bali Cakrawala Geosurvey",
    subtitle: "Company Profile, Services & Product Catalog",
    category: "Web Platforms",
    scope: "web",
    status: "Released",
    year: "2025",
    role: "Full-Stack Web Developer",
    coverImage: baliCakrawalaCover,
    liveUrl: "https://www.balicakrawalageosurvey.com",
    techStack: ["Laravel 12", "PHP", "Blade", "Vite", "MySQL", "Eloquent ORM"],
    description:
      "A responsive website for a surveying and mapping business, showcasing its services and a dynamic product catalog.",
    detail:
      "Built an authenticated dashboard so the client could manage site content and product listings independently. Integrated WhatsApp for customer inquiries.",
    gallery: [
      {
        title: "Company Profile",
        src: "/images/projects/balicakrawala/balicakrawala1.webp",
        alt: "Bali Cakrawala Geosurvey Home",
      },
      {
        title: "Services",
        src: "/images/projects/balicakrawala/balicakrawala2.webp",
        alt: "Bali Cakrawala Geosurvey partners section",
      },
      {
        title: "Product Catalog",
        src: "/images/projects/balicakrawala/balicakrawala3.webp",
        alt: "Bali Cakrawala Geosurvey services section",
      },
      {
        title: "Contact Us",
        src: "/images/projects/balicakrawala/balicakrawala4.webp",
        alt: "Bali Cakrawala Geosurvey product catalog section",
      }
    ],
  },
  {
    slug: "transkudamas88",
    name: "Transkudamas88 Jakarta",
    subtitle: "Chauffeured Car Rental & Fleet Catalog",
    category: "Web Platforms",
    scope: "web",
    status: "Released",
    role: "Full-Stack Developer",
    coverImage: "/images/projects/transkudamas/transkudamas88-cover.webp",
    liveUrl: "https://www.transkudamas88.com",
    techStack: ["Next.js", "Tailwind CSS", "PHP", "MySQL", "Vercel"],
    description:
      "A responsive website for a chauffeur-driven car rental business in Depok, showcasing its fleet, services, and contact channels.",
    detail:
      "Built a Next.js frontend and PHP/MySQL backend so the client could manage fleet listings through a dynamic catalog. Deployed the frontend on Vercel.",
    gallery: [],
  },
  {
    slug: "documind-id",
    name: "DocuMind ID",
    subtitle: "Indonesian Document Question Answering",
    category: "AI & Machine Learning",
    scope: "ai",
    status: "Released",
    role: "Developer",
    coverImage: "/images/projects/documind/documind-id-mark.png",
    liveUrl: "https://documind-id.vercel.app/",
    techStack: ["Next.js", "Gemini API", "LLM", "RAG"],
    description:
      "A document question-answering application that lets users find information in Indonesian-language documents through natural-language queries.",
    detail:
      "Built a full-stack Next.js application with a retrieval-augmented generation pipeline and the Google Gemini API to ground answers in relevant document content.",
    gallery: [
      {
        title: "DocuMind ID Interface",
        src: "/images/projects/documind/documind1.webp",
        alt: "DocuMind ID homepage",
      }
    ],
  },
  {
    slug: "dhurva-tech",
    name: "Dhurva Tech",
    subtitle: "Official Company Website",
    category: "Software Engineering",
    scope: "web",
    status: "Released",
    role: "Co-Founder & Full-Stack Developer",
    coverImage: "/images/projects/dhurva/dhurva-tech-mark.png",
    liveUrl: "https://www.dhurvatech.com",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "PHP",
      "MySQL",
      "React Helmet",
      "Vercel",
      "Git Hooks",
    ],
    description:
      "Designed and developed the official company website of Dhurva Tech to showcase its software engineering, web development, and AI/ML services.",
    detail:
      "Built a responsive frontend and a PHP-based backend with dynamic portfolio management, implemented SEO optimization using React Helmet, and established a Git Hook-based deployment workflow.",
    gallery: [],
  },
  {
    slug: "judijadirugi",
    name: "JudiJadiRugi",
    subtitle: "YouTube Comment Detection & Human-in-the-Loop Review",
    category: "AI & Machine Learning",
    scope: "ai",
    status: "Unreleased",
    year: "2025",
    role: "Independent Full-Stack & ML Developer",
    coverImage: judiJadiRugiCover,
    techStack: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Logistic Regression",
      "XGBoost",
      "TF-IDF",
      "Next.js",
      "PostgreSQL",
      "Prisma ORM",
      "YouTube Data API",
    ],
    description:
      "A web application that uses natural language processing to detect YouTube comments promoting online gambling. Admins review user-submitted corrections before adding them as labeled data.",
    detail:
      "Built a classification pipeline using 10,230 comments, character normalization, obfuscation handling, and TF-IDF features. Logistic Regression outperformed XGBoost, reaching 97.80% accuracy and a 97.30% F1 score.",
    gallery: [
      {
        title: "System Overview",
        src: "/assets/aistudio/image_6595af86.png",
        alt: "JudiJadiRugi desktop and mobile interface overview",
      },
            {
        title: "System Overview",
        src: "/assets/aistudio/judijadirugi1.webp",
        alt: "JudiJadiRugi homepage",
      },
            {
        title: "System Overview",
        src: "/assets/aistudio/judijadirugi2.webp",
        alt: "JudiJadiRugi scan results",
      },
    ],
  },
  {
    slug: "myunires",
    name: "MyUnires UMY",
    subtitle: "University Student Residence Management System",
    category: "Web Platforms",
    scope: "web",
    status: "Unreleased",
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
      "A student residence platform for Universitas Muhammadiyah Yogyakarta that supports Quran memorization tracking, assignments, scoring, leaderboards, learning materials, and residence administration.",
    detail:
      "Worked in a four-person team to build workflows for residents, assistant supervisors, supervisors, and admins, including campus email authentication. Recognized as a Top 10 Capstone Project.",
    gallery: [],
  },
];
