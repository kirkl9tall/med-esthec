import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
  description:
    "Gesichtsverjüngung Zürich & Anti-Aging Behandlung Zürich: Ärztliche Verfahren zur Hautverjüngung Gesicht & Behandlung feiner Falten bei Jerumed Ästhetik. Jetzt beraten lassen.",
  keywords: [
    "Gesichtsverjüngung Zürich",
    "Anti-Aging Behandlung Zürich",
    "Hautverjüngung Gesicht",
    "Behandlung feiner Falten",
    "Ästhetische Gesichtsbehandlung Zürich",
    "Faltenbehandlung Zürich",
    "Botox Zürich",
    "Hyaluron Zürich",
    "Endolifting Zürich",
    "SecretPro Zürich",
    "Jerumed Ästhetik",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/gesichtsverjuengung-anti-aging-zuerich",
  },
  openGraph: {
    title: "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
    description:
      "Ärztlich fundierte Verfahren zur Hautverjüngung Gesicht und Behandlung feiner Falten in Zürich. Individuelle Beratung ohne Erfolgsgarantien.",
    url: "https://www.med-esthec.ch/gesichtsverjuengung-anti-aging-zuerich",
    images: [{ url: "/zo_skinhealth.webp", width: 1200, height: 630, alt: "Gesichtsverjüngung und Anti-Aging Zürich — Jerumed" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
    description: "Anti-Aging Behandlung & Hautverjüngung Gesicht in Zürich bei Jerumed Ästhetik. Jetzt online buchen.",
    images: ["/zo_skinhealth.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/gesichtsverjuengung-anti-aging-zuerich#procedure",
  name: "Gesichtsverjüngung und Anti-Aging Zürich | Jerumed",
  alternateName: [
    "Gesichtsverjüngung Zürich",
    "Anti-Aging Behandlung Zürich",
    "Hautverjüngung Gesicht",
    "Behandlung feiner Falten",
    "Ästhetische Gesichtsbehandlung Zürich",
  ],
  description:
    "Ärztlich geleitete ästhetische Verfahren zur Gesichtsverjüngung, Hautverjüngung und Behandlung feiner Falten in Zürich. Umfassende Aufklärung ohne Erfolgsgarantien.",
  url: "https://www.med-esthec.ch/gesichtsverjuengung-anti-aging-zuerich",
  image: "https://www.med-esthec.ch/zo_skinhealth.webp",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: "Gesicht",
  provider: {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    name: "Jerumed Ästhetik & MedEsthec",
    telephone: "+41442440990",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Gibt es garantierte Behandlungserfolge bei der Gesichtsverjüngung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Nach den Bestimmungen des Schweizer Heilmittelrechts dürfen keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Die Ergebnisse variieren individuell je nach Hautzustand, Alter, Lebensstil und genetischer Veranlagung.",
      },
    },
    {
      "@type": "Question",
      name: "Welche Verfahren werden bei Jerumed Ästhetik angeboten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wir bieten Botulinumtoxin (Botox®), Hyaluronsäure-Filler, Skinbooster, PRP-Eigenbluttherapie, Endolifting Laser, SecretPro RF-Microneedling & fraktionierten CO₂-Laser, Biostimulatoren (Sculptra®) sowie medizinische ZO® Skin Health Pflege an.",
      },
    },
    {
      "@type": "Question",
      name: "An welchen Standorten wird die Gesichtsverjüngung angeboten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Behandlungen stehen Ihnen an unseren Standorten in Zürich Altstetten, Zürich Seefeld und Dübendorf zur Verfügung.",
      },
    },
  ],
};

export default function GesichtsverjuengungLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}

