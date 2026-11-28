export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
};

export const contactProfile = {
  heading: "Contact",
  intro:
    "Open to full-stack engineering roles, custom web systems, and applied AI collaborations.",
  monogram: "F · A · R",
  fullName: "Fauzan Althaf Rianto",
  title: "Full-Stack & AI/ML Engineer",
  location: "Yogyakarta, Indonesia",
  email: "fauzangriya@gmail.com",
};

/**
 * Edit or add your external links here (e.g. LinkedIn, Instagram).
 */
export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "fauzangriya@gmail.com",
    href: "mailto:fauzangriya@gmail.com",
    copyable: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Jantopthegreat",
    href: "https://github.com/Jantopthegreat",
    external: true,
  },
  {
    id: "location",
    label: "Based in",
    value: "Yogyakarta, Indonesia",
  },
];
