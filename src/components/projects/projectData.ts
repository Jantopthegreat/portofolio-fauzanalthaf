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
    detail: `Developed an end-to-end machine learning pipeline using 3,000+ source records from the Indonesia Family Life Survey (IFLS). The development process involved missing value imputation, categorical encoding, feature scaling, feature engineering, and SHAP-based feature selection, retaining 16 features for model development.

Addressed a reported class imbalance of 77.6% to 22.4% using Borderline-SMOTE and class weighting where applicable. Benchmarked six classification algorithms: Logistic Regression, Random Forest, XGBoost, CatBoost, K-Nearest Neighbors (KNN), and Support Vector Machine (SVM). Used Stratified 5-Fold Cross-Validation, Optuna-tuned hyperparameters, and decision threshold optimization.

In the final recorded experiment, Logistic Regression achieved the highest mean ROC-AUC of 0.856, with a mean accuracy of 81.93%, precision of 58.15%, recall of 70.77%, and F1-score of 63.56%. The selected model used a decision threshold of 0.57 and was serialized using Joblib for application integration.

Integrated the model through FastAPI into a full-stack healthcare application built with React, TypeScript, MySQL, and Prisma ORM. Implemented frontend and backend input validation to maintain consistency between application inputs and the model preprocessing pipeline. Deployed the application on an Ubuntu VPS using Nginx and Uvicorn, supporting screening workflows with more than 100 maternal records.`,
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
    detail: `Developed a full-stack company website using Laravel, PHP, Blade, Vite, MySQL, and Eloquent ORM, translating client requirements into a responsive and maintainable digital platform.

Implemented an authenticated administration dashboard with content management capabilities for services, business partners, contact information, and product listings. Designed a dynamic product catalog that organizes surveying equipment by category and offering type, including sales and rental offerings.

Developed dashboard statistics to help administrators monitor product listings by category and offering type. Integrated WhatsApp-based customer inquiries to simplify communication between potential customers and the business.

The application enables the client to manage website content without requiring direct modifications to the source code, reducing dependency on developers for routine content maintenance.`,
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
    detail: `Developed a full-stack web application using Next.js, Tailwind CSS, PHP, and MySQL to support the client's digital presence and vehicle catalog management.

Designed a responsive frontend that presents available vehicles and rental services across desktop and mobile devices. Integrated the frontend with a PHP and MySQL backend to support dynamic fleet listings and database-driven content.

Implemented a content management workflow that allows the client to maintain vehicle information without manually editing website source code.

Deployed the frontend on Vercel, delivering a publicly accessible business website that supports customer inquiries and provides the company with a maintainable digital platform for showcasing its rental fleet.`,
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
    detail: `Developed a full-stack AI application using Next.js and Google Gemini API, combining Large Language Models (LLMs) with Retrieval-Augmented Generation (RAG).

Designed a document question-answering workflow in which relevant document context is retrieved before being passed to the language model. The retrieved information provides additional context for answer generation, rather than relying solely on the model's pretrained knowledge.

Integrated Google Gemini API to generate contextual responses based on retrieved document content, with a focus on Indonesian-language questions and documents.

Built the application interface and AI integration within a unified Next.js application and deployed it on Vercel. The project demonstrates practical experience in Generative AI integration, document retrieval, context-aware response generation, and full-stack AI application development.`,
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
    detail: `Developed Dhurva Tech's official company website as a Co-Founder and Full-Stack Developer, translating the company's business objectives and service offerings into a public-facing digital platform.

Developed a responsive frontend using React, TypeScript, Vite, and Tailwind CSS, supported by a PHP and MySQL backend for dynamic portfolio content management.

Implemented page metadata management using React Helmet to support search engine visibility and structured presentation of company information. Established a Git Hook-based deployment workflow and deployed the frontend through Vercel.

The website supports the company's business development activities by providing prospective clients with a centralized reference for its technical expertise, previous projects, and service offerings. It also reflects my experience combining software development with business positioning and entrepreneurial decision-making.`,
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
    detail: `Independently developed an end-to-end NLP classification system as part of my undergraduate thesis, using a dataset of 10,230 labeled Indonesian-language YouTube comments.

Designed a text preprocessing pipeline to address noisy and unstructured content, including character normalization and obfuscation handling. Applied Term Frequency-Inverse Document Frequency (TF-IDF) to transform textual content into numerical feature representations suitable for machine learning classification.

Benchmarked Logistic Regression against XGBoost to evaluate their effectiveness in detecting online gambling promotional comments. Logistic Regression achieved an accuracy of 97.80%, precision of 98.18%, recall of 96.43%, and F1-score of 97.30% in the experiment reported in my CV.

Implemented a confidence-based classification workflow and a two-layer Human-in-the-Loop mechanism in which users can submit feedback on model predictions and administrators review corrections before incorporating them into a labeled feedback dataset.

Integrated the machine learning pipeline with the YouTube Data API, FastAPI, Next.js, PostgreSQL, and Prisma ORM. Developed the complete application independently, covering dataset preparation, model experimentation, backend API development, database design, frontend development, and feedback management.

The project explores how machine learning and human oversight can work together to support the detection of harmful promotional content on digital platforms.`,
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
    detail: `Led a four-person development team as Team Leader and Full-Stack Developer, overseeing requirements analysis, system design, task delegation, development coordination, and technical implementation.

Developed a multi-role application supporting four distinct user workflows, with features including Quran memorization progress tracking, assignment management, scoring, leaderboards, learning materials, and residence administration.

Built the system using Next.js, React, TypeScript, Tailwind CSS, Express.js, Prisma ORM, and MySQL. Implemented institutional email authentication and Role-Based Access Control (RBAC) to manage permissions according to user responsibilities.

The application was designed to centralize academic and residential activities that would otherwise require separate administrative processes.

Recognized as a Top 10 Capstone Project at Universitas Muhammadiyah Yogyakarta and presented at Sleman City Hall, demonstrating the team's ability to translate institutional requirements into a functional software solution while maintaining effective project coordination.`,
    gallery: [],
  },
];
