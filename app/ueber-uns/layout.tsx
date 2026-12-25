import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über uns — Dr. Awad Abuawad | MedEsthec Zürich",
  description: "MedEsthec Zürich: Lernen Sie Dipl. Arzt Awad Abuawad und unsere Praxis für minimal-invasive ästhetische Medizin in Zürich Seefeld kennen.",
  keywords: [
    "Dipl. Arzt Awad Abuawad", "Dr. Awad Abuawad", "Dr. Abuawad Zürich", "Awad Abuawad",
    "MedEsthec Zürich", "Praxis ästhetische Medizin Zürich", "Über uns MedEsthec",
    "Ästhetische Medizin Zürich Seefeld", "Faltenbehandlung Zürich Arzt", "Ästhetischer Arzt Zürich",
    "Ganzheitliche ästhetische Medizin Zürich", "MedEsthec Seefeldstrasse 187",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/ueber-uns",
  },
  openGraph: {
    title: "Über MedEsthec Zürich — Dipl. Arzt Awad Abuawad",
    description: "Ihre Praxis für minimal-invasive ästhetische Medizin in Zürich Seefeld. Dipl. Arzt Awad Abuawad — natürliche Ästhetik ohne OP.",
    url: "https://www.med-esthec.ch/ueber-uns",
    images: [{ url: "/doc2.webp", width: 1200, height: 630, alt: "Dipl. Arzt Awad Abuawad — MedEsthec Zürich" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Über MedEsthec Zürich — Dipl. Arzt Awad Abuawad",
    description: "Praxis für ästhetische Medizin in Zürich Seefeld: Dipl. Arzt Awad Abuawad. Natürliche Resultate ohne OP.",
    images: ["/doc2.webp"],
  },
};

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.med-esthec.ch/#clinic",
  name: "MedEsthec Zürich — Praxis für Ästhetische Medizin",
  url: "https://www.med-esthec.ch/ueber-uns",
  image: "https://www.med-esthec.ch/doc2.webp",
  telephone: "+41442440990",
  email: "info@med-esthec.ch",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Seefeldstrasse 187",
    addressLocality: "Zürich",
    postalCode: "8008",
    addressCountry: "CH",
  },
  founder: {
    "@type": "Physician",
    name: "Dipl. Arzt Awad Abuawad",
    jobTitle: "Praxisleiter & Arzt für Ästhetische Medizin",
    medicalSpecialty: "Aesthetic Medicine",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/ueber-uns/#breadcrumb",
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
      name: "Über uns",
      item: "https://www.med-esthec.ch/ueber-uns",
    },
  ],
};

export default function UeberUnsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
