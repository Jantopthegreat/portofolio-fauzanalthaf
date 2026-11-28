import type { StaticImageData } from "next/image";

export type WorkExperienceEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  detail: string;
};

export type OrganizationExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  photo?: string | StaticImageData;
  photoAlt?: string;
};

export const workExperiences: [WorkExperienceEntry, ...WorkExperienceEntry[]] = [
  {
    role: "Co-Founder, Full-Stack Developer & AI/ML Engineer",
    company: "Dhurva Tech",
    period: "May 2026–Present",
    location: "Yogyakarta, Indonesia",
    summary:
      "Co-founded a software house and coordinated a four-person team that delivered three client web applications from requirements to production in two to four weeks per project. Scoped client requirements, selected technology stacks, developed interfaces, APIs, and databases, and deployed on VPS or Vercel. Planned projects, assigned work, communicated with clients, prepared technical reports, and assessed resources and feasibility.",
    detail:
      "Led machine learning development for HaloIna, benchmarking six classifiers. Logistic Regression reached a mean ROC-AUC of 0.856 in the final recorded experiment. Integrated the model into a live postpartum depression screening workflow and am designing YOLO26-based computer vision research.",
  },
  {
    role: "Full-Stack Web Developer Intern",
    company: "DISKOMINFOSAN Kota Yogyakarta",
    period: "Nov 2025–Jan 2026",
    location: "Yogyakarta, Indonesia",
    summary:
      "Built a Bug Reporting & Handling System prototype for municipal applications in a three-person team. Implemented Next.js and TypeScript interfaces, Express.js APIs, MySQL and Prisma ORM workflows, Google OAuth, and access control for four roles.",
    detail:
      "Owned the Reporter, Production Team Lead, and Admin modules. The prototype also supported a Superadmin role, report tracking, dashboard statistics, search, filtering, and export. Participated in requirements meetings, progress reporting, and documentation.",
  },
];

export const organizationExperiences: OrganizationExperienceEntry[] = [
  {
    id: "kmti-psdm",
    organization: "Keluarga Mahasiswa Teknologi Informasi",
    role: "Head of Student Resource Development",
    period: "Nov 2024–Nov 2025",
    location: "Yogyakarta, Indonesia",
    summary:
      "Led a 13-member division and delegated ownership of eight programs. Met all defined performance targets and success criteria.",
  },
  {
    id: "it-specta-steering",
    organization: "IT Specta UMY",
    role: "Steering Committee",
    period: "Jan–Jun 2025",
    location: "Yogyakarta, Indonesia",
    summary:
      "Coordinated with stakeholders and helped deliver a Fun Run attended by more than 300 participants.",
  },
  {
    id: "it-specta-event",
    organization: "IT Specta UMY",
    role: "Head of Event Division",
    period: "Jan–Jun 2024",
    location: "Yogyakarta, Indonesia",
    summary:
      "Led a ten-member team across four programs and managed an event budget of approximately IDR 40 million. Coordinated speakers, vendors, and university stakeholders. The national seminar drew more than 175 participants against a target of 150.",
  },
  {
    id: "kmti-kastrad",
    organization: "Keluarga Mahasiswa Teknologi Informasi",
    role: "Staff of Strategic Studies and Advocacy (KASTRAD)",
    period: "Nov 2023–Nov 2024",
    location: "Yogyakarta, Indonesia",
    summary: "Coordinated internal study activities and program sessions.",
  },
  {
    id: "mataf-event",
    organization: "Mataf Teknik UMY 2023",
    role: "Staff of Event Division",
    period: "May–Sep 2023",
    location: "Yogyakarta, Indonesia",
    summary:
      "Coordinated the event schedule, prepared the crew, and kept activities on schedule across divisions.",
  },
  {
    id: "kmti-iptek",
    organization: "Keluarga Mahasiswa Teknologi Informasi",
    role: "Staff of Science and Technology (IPTEK)",
    period: "Nov 2022–Jun 2023",
    location: "Yogyakarta, Indonesia",
    summary: "Planned internal activities and community engagement programs.",
  },
];
