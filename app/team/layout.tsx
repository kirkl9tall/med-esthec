import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unser Team — Dipl. Arzt Awad Abuawad | MedEsthec",
  description: "Unser Team bei MedEsthec Zürich: Dipl. Arzt Awad Abuawad (Praxisleitung & Allgemeinmedizin FMH) für sichere & natürliche Ästhetik.",
  keywords: [
    "Dr. Awad Abuawad", "Awad Abuawad", "Abuawad Awad", "Dr. Abuawad", "Dr Abu Awad", "Abu Awad",
    "MedEsthec Team", "Ästhetische Medizin Arzt Zürich", "Arzt ästhetische Behandlungen Zürich",
    "Praxisleitung MedEsthec", "Ästhetik Spezialist Zürich",
    "Über uns MedEsthec", "Ärzte MedEsthec Zürich",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/team",
  },
  openGraph: {
    title: "Team — Dipl. Arzt Awad Abuawad | MedEsthec Zürich",
    description: "Unser Team: Dipl. Arzt Awad Abuawad — Experte für ästhetische Medizin in Zürich. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/team",
  },
};

const abuawadSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": "https://www.med-esthec.ch/team#abuawad",
  name: "Awad Abuawad",
  alternateName: ["Dr. Awad Abuawad", "Abuawad Awad", "Dr. Abuawad", "Abu Awad", "Dr. Abu Awad"],
  jobTitle: "Praxisleitung & Allgemeinmedizin FMH",
  description: "Praxisleiter und Allgemeinmediziner mit eidgenössischem Diplom. Spezialisiert auf ästhetische Medizin in Zürich. Sprachen: Deutsch, Arabisch.",
  url: "https://www.med-esthec.ch/team",
  image: "https://www.med-esthec.ch/doc2.webp",
  worksFor: {
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic",
    name: "MedEsthec Zürich",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Seefeldstrasse 187",
      addressLocality: "Zürich",
      postalCode: "8008",
      addressCountry: "CH",
    },
  },
  knowsLanguage: ["de", "ar"],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/team/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Startseite",
      item: "https://www.med-esthec.ch",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Team",
      item: "https://www.med-esthec.ch/team",
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(abuawadSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
