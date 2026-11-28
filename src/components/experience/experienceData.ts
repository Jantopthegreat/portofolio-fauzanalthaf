import type { StaticImageData } from "next/image";

export type WorkExperienceEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
};

export type OrganizationExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  /** Optional photo path in /public (e.g. "/images/experience/org-01.webp") */
  photo?: string | StaticImageData;
  photoAlt?: string;
};

/**
 * Edit this with your Work Experience (1 entry).
 */
export const workExperience: WorkExperienceEntry = {
  role: "Role Title",
  company: "Company Name",
  period: "Month 20XX — Month 20XX",
  location: "City, Indonesia",
  summary:
    "Write a short summary of your work experience here — your role, main responsibilities, and what you built or contributed to.",
};

/**
 * Edit these 4 entries with your Organization Experiences and optional photos.
 */
export const organizationExperiences: OrganizationExperienceEntry[] = [
  {
    id: "org-1",
    organization: "Organization 1",
    role: "Your Role",
    period: "20XX — 20XX",
    location: "Yogyakarta, Indonesia",
    summary:
      "Write a short summary of your involvement in this organization, your responsibilities, and key activities.",
  },
  {
    id: "org-2",
    organization: "Organization 2",
    role: "Your Role",
    period: "20XX — 20XX",
    location: "Yogyakarta, Indonesia",
    summary:
      "Write a short summary of your involvement in this organization, your responsibilities, and key activities.",
  },
  {
    id: "org-3",
    organization: "Organization 3",
    role: "Your Role",
    period: "20XX — 20XX",
    location: "Yogyakarta, Indonesia",
    summary:
      "Write a short summary of your involvement in this organization, your responsibilities, and key activities.",
  },
  {
    id: "org-4",
    organization: "Organization 4",
    role: "Your Role",
    period: "20XX — 20XX",
    location: "Yogyakarta, Indonesia",
    summary:
      "Write a short summary of your involvement in this organization, your responsibilities, and key activities.",
  },
];
