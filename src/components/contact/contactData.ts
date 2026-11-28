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
  monogram: "",
  fullName: "Fauzan Althaf Rianto",
  title: "Software Engineer & AI/ML Engineer",
  location: "Yogyakarta, Indonesia",
  email: "fauzangriya@gmail.com",
};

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
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/fauzanaltr",
    href: "https://www.linkedin.com/in/fauzanaltr/",
    external: true,
  },
  {
    id: "dhurva-tech",
    label: "Dhurva Tech",
    value: "dhurvatech.com",
    href: "https://www.dhurvatech.com",
    external: true,
  },
  {
    id: "location",
    label: "Based in",
    value: "Yogyakarta, Indonesia",
  },
];
