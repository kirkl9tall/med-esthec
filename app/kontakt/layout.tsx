import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt & Standorte in Zürich | MedEsthec Seefeld",
  description:
    "Kontaktieren Sie MedEsthec Zürich an der Seefeldstrasse 187 & Badenerstrasse 621. Faltenbehandlung, Hyaluron & Laser-Behandlungen. Jetzt Termin buchen.",
  keywords: [
    "MedEsthec Kontakt",
    "MedEsthec Zürich Seefeld",
    "MedEsthec Altstetten",
    "Termin buchen Ästhetische Medizin Zürich",
    "Faltenbehandlung Zürich Termin",
    "Dipl. Arzt Awad Abuawad Kontakt",
    "Seefeldstrasse 187 Zürich",
    "Badenerstrasse 621 Zürich",
    "Ästhetik Praxis Zürich Öffnungszeiten",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/kontakt",
  },
  openGraph: {
    title: "Kontakt & Standorte — MedEsthec Zürich Seefeld & Altstetten",
    description:
      "Vereinbaren Sie Ihren Beratungstermin für ästhetische Medizin bei MedEsthec an unseren Standorten in Zürich Seefeld und Altstetten.",
    url: "https://www.med-esthec.ch/kontakt",
    siteName: "MedEsthec Zürich",
    locale: "de_CH",
    type: "website",
  },
};

export default function KontaktLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic",
    "name": "MedEsthec Zürich — Praxis für Ästhetische Medizin",
    "url": "https://www.med-esthec.ch/kontakt",
    "telephone": "+41 44 244 09 90",
    "email": "info@med-esthec.ch",
    "availableService": [
      { "@type": "MedicalProcedure", "name": "Faltenbehandlung Zürich" },
      { "@type": "MedicalProcedure", "name": "Hyaluron Filler Zürich" },
      { "@type": "MedicalProcedure", "name": "Endolifting Zürich" },
      { "@type": "MedicalProcedure", "name": "Laser Haarentfernung Zürich" },
      { "@type": "MedicalProcedure", "name": "Fett-weg-Spritze Lipolyse" }
    ],
    "department": [
      {
        "@type": "MedicalClinic",
        "name": "MedEsthec Zürich Seefeld",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Seefeldstrasse 187",
          "addressLocality": "Zürich",
          "postalCode": "8008",
          "addressRegion": "ZH",
          "addressCountry": "CH"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Wednesday", "Friday"],
            "opens": "14:00",
            "closes": "18:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "10:00",
            "closes": "13:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "14:00",
            "closes": "18:00"
          }
        ]
      },
      {
        "@type": "MedicalClinic",
        "name": "MedEsthec Zürich Altstetten",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Badenerstrasse 621",
          "addressLocality": "Zürich",
          "postalCode": "8048",
          "addressRegion": "ZH",
          "addressCountry": "CH"
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.med-esthec.ch/kontakt/#breadcrumb",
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
        name: "Kontakt",
        item: "https://www.med-esthec.ch/kontakt",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
