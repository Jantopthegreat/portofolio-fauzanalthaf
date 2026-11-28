export type CertificateImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type CredentialDate = {
  dateTime: string;
  label: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  recognition: "National Certification" | "International Certification";
  issued: CredentialDate;
  validUntil?: CredentialDate;
  description: string;
  image?: CertificateImage;
  verificationUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "associate-data-scientist",
    title: "Certified Associate Data Scientist (CADS)",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    recognition: "National Certification",
    issued: { dateTime: "2026-03-17", label: "March 17, 2026" },
    validUntil: { dateTime: "2029-03-17", label: "March 17, 2029" },
    image: {
      src: "/certifications/bnsp-cads.webp",
      alt: "BNSP Certified Associate Data Scientist certificate",
      width: 1131,
      height: 1600,
    },
    description:
      "National competency certification validating expertise in data processing, statistical analysis, and applied machine learning.",
  },
  {
    id: "it-specialist-artificial-intelligence",
    title: "IT Specialist – Artificial Intelligence (ITS-AI)",
    issuer: "Certiport (Pearson VUE)",
    recognition: "International Certification",
    issued: { dateTime: "2026-06-04", label: "June 4, 2026" },
    validUntil: { dateTime: "2031-06-04", label: "June 4, 2031" },
    image: {
      src: "/certifications/certiport-its-ai.webp",
      alt: "Certiport IT Specialist – Artificial Intelligence certificate",
      width: 1600,
      height: 1237,
    },
    verificationUrl: "https://verify.certiport.com",
    description:
      "International certification validating foundational competencies in artificial intelligence, machine learning, data processing, AI implementation, and responsible AI practices.",
  },
];
