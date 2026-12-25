import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
  description:
    "PRP Haarbehandlung in Zürich (Altstetten, Seefeld, Dübendorf, Felsenau): Natürliche Eigenbluttherapie gegen Haarausfall und für Haarwachstum bei Jerumed Ästhetik. Jetzt beraten lassen.",
  keywords: [
    "PRP Haare Zürich",
    "PRP gegen Haarausfall",
    "Eigenbluttherapie Haare",
    "Haarwachstum Behandlung Zürich",
    "PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau",
    "PRP Haarbehandlung Zürich",
    "Eigenbluttherapie Haare Zürich",
    "Haarausfall stoppen Zürich",
    "Jerumed Ästhetik PRP",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/prp-haare-zuerich",
  },
  openGraph: {
    title: "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
    description:
      "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden.",
    url: "https://www.med-esthec.ch/prp-haare-zuerich",
    images: [{ url: "/prp-before-after.webp", width: 1200, height: 630, alt: "PRP Haarbehandlung Zürich — Jerumed" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
    description: "PRP Eigenbluttherapie gegen Haarausfall in Zürich bei Jerumed Ästhetik. Jetzt Termin buchen.",
    images: ["/prp-before-after.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/prp-haare-zuerich#procedure",
  name: "PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall | Jerumed",
  alternateName: [
    "PRP Haare Zürich",
    "PRP gegen Haarausfall",
    "Eigenbluttherapie Haare",
    "Haarwachstum Behandlung Zürich",
    "PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau",
  ],
  description:
    "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
  url: "https://www.med-esthec.ch/prp-haare-zuerich",
  image: "https://www.med-esthec.ch/prp-before-after.webp",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: "Kopfhaut",
  provider: {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    name: "Jerumed Ästhetik & MedEsthec",
    telephone: "+41442440990",
  },
  offers: [
    { "@type": "Offer", name: "PRP Haarbehandlung Einzelsitzung", price: "350", priceCurrency: "CHF" },
    { "@type": "Offer", name: "PRP Haarbehandlung 3er-Aufbaukur", price: "900", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie wirkt die PRP-Eigenbluttherapie gegen Haarausfall?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
      },
    },
    {
      "@type": "Question",
      name: "An welchen Standorten wird die PRP-Haarbehandlung angeboten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die PRP-Haarbehandlung wird im gesamten Jerumed Praxisnetzwerk angeboten: Zürich Altstetten, Zürich Seefeld, Dübendorf und Praxis Felsenau (Wald ZH).",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet die PRP-Haarbehandlung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Einzelsitzung für die Kopfhaut kostet CHF 350.–. Die empfohlene 3er-Aufbaukur bieten wir für CHF 900.– an.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es bei der PRP-Eigenbluttherapie Risiken oder Allergien?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Da ausschliesslich körpereigenes, zentrifugiertes Blutplasma ohne synthetische Fremdstoffe verwendet wird, sind allergische Reaktionen oder Abwehrreaktionen ausgeschlossen.",
      },
    },
  ],
};

export default function PRPHaareLayout({ children }: { children: React.ReactNode }) {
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

