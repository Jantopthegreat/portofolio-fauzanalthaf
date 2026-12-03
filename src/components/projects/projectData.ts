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
      "HaloIna is an AI-powered healthcare web application designed to support early risk screening of postpartum depression. The platform connects patients, midwives, and super admins through dedicated role-based workflows, enabling maternal mental health screening and helping patients locate nearby community health centers through Google Maps integration.",
    detail: `Built a screening pipeline from 3,000+ IFLS source records and benchmarked six classifiers with stratified 5-fold cross-validation. The final pipeline used 16 features and applied Borderline-SMOTE and class weighting where applicable to address a reported 77.6% to 22.4% class imbalance. The project’s reported methodology included SHAP feature selection and Optuna tuning.

Logistic regression led the recorded experiment with a mean ROC-AUC of 0.856. At a 0.57 threshold, it averaged 81.93% accuracy, 58.15% precision, 70.77% recall, and 63.56% F1. I exported the model with Joblib and deployed it through FastAPI on an Ubuntu VPS, supporting screening workflows with more than 100 maternal records.`,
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
      "A company website developed for Bali Cakrawala Geosurvey, a business providing surveying, mapping, and geospatial services. The platform presents the company's professional services, business partnerships, and surveying equipment catalog while providing accessible communication channels for potential customers.",
    detail: `Built a responsive Laravel and MySQL website with a catalog that groups surveying equipment by category and separates sales from rentals. Integrated WhatsApp so customers can inquire directly.

Built an authenticated dashboard for managing services, partners, contacts, and listings. Dashboard statistics summarize listings by category and offering type, and the client can update content without editing source code.`,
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
      "A responsive business website developed for Transkudamas88, a chauffeur-driven car rental service based in Depok. The platform provides customers with an accessible overview of available vehicles, rental services, and business contact information.",
    detail: `Built a responsive Next.js website that presents the rental fleet and services. Connected it to a PHP and MySQL backend to keep vehicle listings dynamic.

Implemented a workflow that lets the client update fleet listings without editing source code. Deployed the public frontend on Vercel so customers can browse vehicles and contact the business.`,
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
      "DocuMind ID is a Generative AI-powered document question-answering application designed to help users retrieve information from Indonesian-language documents through natural-language queries. It provides a conversational approach to document exploration, reducing the need to manually search through lengthy document content.",
    detail: `Built a full-stack Next.js app with a retrieval-augmented generation pipeline for Indonesian-language documents. The pipeline retrieves relevant passages before passing them to Google Gemini to ground its answers.

Implemented the conversational interface and AI integration in the same Next.js app and deployed it on Vercel.`,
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
      "The official company website of Dhurva Tech, a software house co-founded to deliver software engineering, web development, and artificial intelligence solutions. The website serves as the company's digital identity, presenting its services, project portfolio, and professional capabilities to prospective clients.",
    detail: `Built a responsive React and TypeScript website that presents Dhurva Tech’s services and past work to prospective clients. A PHP and MySQL backend lets admins manage portfolio content.

Used React Helmet to manage page metadata for search engines, set up a Git hook-based deployment workflow, and hosted the frontend on Vercel.`,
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
      "JudiJadiRugi is a web-based Natural Language Processing (NLP) application designed to identify YouTube comments promoting online gambling. The system combines machine learning-based text classification with a Human-in-the-Loop feedback mechanism, allowing users to submit corrections and administrators to review potential additions to the labeled dataset.",
    detail: `For my undergraduate thesis, I built an NLP pipeline using 10,230 labeled Indonesian-language YouTube comments, character normalization, obfuscation handling, and TF-IDF. Logistic regression outperformed XGBoost in the experiment reported in my CV, with 97.80% accuracy, 98.18% precision, 96.43% recall, and 97.30% F1.

I integrated the model with the YouTube Data API, FastAPI, Next.js, and PostgreSQL. The app uses prediction confidence and a two-step review process. Users submit corrections, and admins approve them before they enter the labeled feedback dataset.`,
    gallery: [
      {
        title: "System Overview",
        src: "/assets/aistudio/image_6595af86.png",
        alt: "JudiJadiRugi desktop and mobile interface overview",
      },
            {
        title: "System Overview",
        src: "/images/projects/judijadirugi/judijadirugi1.webp",
        alt: "JudiJadiRugi homepage",
      },
            {
        title: "System Overview",
        src: "/images/projects/judijadirugi/judijadirugi2.webp",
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
    role: "Team Leader & Full-Stack Developer",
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
      "MyUnires UMY is a web-based student residence management platform developed for Universitas Muhammadiyah Yogyakarta. The application digitizes Quran memorization activities and residence administration through structured workflows for residents, assistant supervisors, supervisors, and administrators.",
    detail: `Led a four-person team through requirements, system design, and delivery. Built four role-based workflows for Quran memorization tracking, assignments, scoring, learning materials, and residence administration.

Implemented campus email authentication and role-based access control in a Next.js, Express.js, and MySQL application. The project earned Top 10 Capstone Project recognition at Universitas Muhammadiyah Yogyakarta and was presented at Sleman City Hall.`,
    gallery: [],
  },
];
