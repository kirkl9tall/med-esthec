import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
  description:
    "Professionelle Gesichtsreinigung & Tiefenreinigung Gesicht in Zürich (Altstetten, Seefeld, Dübendorf): Kosmetische Gesichtsbehandlung, Ausreinigung & Hautpflege ab CHF 140.– bei Jerumed Ästhetik. Jetzt online buchen.",
  keywords: [
    "Professionelle Gesichtsreinigung Zürich",
    "Tiefenreinigung Gesicht Zürich",
    "Kosmetische Gesichtsbehandlung",
    "Hautpflege und Gesichtsreinigung",
    "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
    "Gesichtsreinigung Zürich",
    "Ausreinigung Gesicht Zürich",
    "Aquafacial Zürich",
    "Medizinische Gesichtsreinigung",
    "Jerumed Ästhetik",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/gesichtsreinigung-zuerich",
  },
  openGraph: {
    title: "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
    description:
      "Tiefenreinigung Gesicht, kosmetische Gesichtsbehandlung und Hautpflege in Zürich an den Standorten Altstetten, Seefeld und Dübendorf. Behandlungsdauer ca. 60 Minuten.",
    url: "https://www.med-esthec.ch/gesichtsreinigung-zuerich",
    images: [{ url: "/zo_skinhealth.webp", width: 1200, height: 630, alt: "Professionelle Gesichtsreinigung Zürich — Jerumed Ästhetik" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
    description: "Tiefenreinigung Gesicht, kosmetische Gesichtsbehandlung & Porenverfeinerung in Zürich. Jetzt Termin buchen.",
    images: ["/zo_skinhealth.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/gesichtsreinigung-zuerich#procedure",
  name: "Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik",
  alternateName: [
    "Tiefenreinigung Gesicht Zürich",
    "Kosmetische Gesichtsbehandlung",
    "Hautpflege und Gesichtsreinigung",
    "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
  ],
  description:
    "Professionelle Gesichtsreinigung und Tiefenreinigung des Gesichts in Zürich Altstetten, Seefeld und Dübendorf. Medizinisch fundierte kosmetische Behandlung für ein klares, ebenmässiges Hautbild.",
  url: "https://www.med-esthec.ch/gesichtsreinigung-zuerich",
  image: "https://www.med-esthec.ch/zo_skinhealth.webp",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: "Gesicht",
  provider: {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    name: "Jerumed Ästhetik & MedEsthec",
    telephone: "+41442440990",
  },
  offers: [
    { "@type": "Offer", name: "Professionelle Gesichtsreinigung Basic", price: "140", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Medizinische Tiefenreinigung & Aquafacial", price: "180", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie lange dauert eine professionelle Gesichtsreinigung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Behandlungsdauer beträgt in der Regel ca. 60 Minuten (je nach individuellem Ausreinigungsbedarf 45 bis 75 Minuten).",
      },
    },
    {
      "@type": "Question",
      name: "Welche Methoden werden bei der Gesichtsreinigung angewendet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wir kombinieren dermatologische Hautanalysen, sterile manuelle Ausreinigung von Komedonen und Talgpfropfen, apparative Hydro-Tiefenreinigung (Aquafacial), sanfte Fruchtsäure- und Enzympeelings sowie medizinische ZO® Skin Health Wirkstoffpflege.",
      },
    },
    {
      "@type": "Question",
      name: "An welchen Standorten wird die Gesichtsreinigung angeboten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die professionelle Gesichtsreinigung steht Ihnen an unseren vernetzten Standorten in Zürich Altstetten, Zürich Seefeld und Dübendorf zur Verfügung.",
      },
    },
    {
      "@type": "Question",
      name: "Wie kann ich einen Termin buchen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Termine können rund um die Uhr bequem online über unser Buchungssystem gebucht oder telefonisch unter 044 244 09 90 vereinbart werden.",
      },
    },
  ],
};

export default function GesichtsreinigungLayout({ children }: { children: React.ReactNode }) {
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

