import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faltenbehandlung Zürich — Sanft ohne OP | MedEsthec",
  description:
    "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Botox & Hyaluron-Fillern für natürliche Frische ab CHF 250.– bei Dipl. Arzt Abuawad.",
  keywords: [
    "Faltenbehandlung Zürich",
    "Faltenunterspritzung Zürich",
    "Faltenbehandlung Seefeld",
    "Falten behandeln ohne OP Zürich",
    "Mimikfalten glätten Zürich",
    "Faltenbehandlung Kosten Zürich",
    "Falten Arzt Zürich",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
  },
  openGraph: {
    title: "Faltenbehandlung Zürich — Ohne OP & Natürlich | MedEsthec",
    description:
      "Ganzheitliche Faltenbehandlung ohne OP mit Botox & Hyaluron in Zürich Seefeld ab CHF 250.–. Dipl. Arzt Awad Abuawad. Jetzt buchen.",
    url: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Faltenbehandlung Zürich — MedEsthec" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/faltenbehandlung-zuerich#procedure",
  name: "Faltenbehandlung Zürich",
  alternateName: ["Faltenunterspritzung Seefeld", "Faltenglättung ohne OP Zürich"],
  description: "Ärztliche Faltenbehandlung mit Botulinumtoxin und Hyaluronsäure für natürliche Frische und Glättung von Zornesfalte, Stirnfalten und Krähenfüssen.",
  url: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Gesicht", "Stirn", "Augenbereich", "Mundwinkel"],
  provider: {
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
    telephone: "+41442440990",
  },
  offers: [
    { "@type": "Offer", name: "Faltenbehandlung Botox (1 Zone)", price: "250", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Faltenbehandlung Hyaluron", price: "450", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was kostet eine professionelle Faltenbehandlung in Zürich?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für eine Faltenbehandlung bei MedEsthec in Zürich Seefeld beginnen ab CHF 250.– für 1 Zone mit Botox (z.B. Zornesfalte). Bei Hyaluronsäure-Fillern (z.B. Nasolabialfalten) beginnen die Preise ab CHF 450.– pro Behandlung.",
      },
    },
    {
      "@type": "Question",
      name: "Was ist der Unterschied zwischen Botox und Hyaluron gegen Falten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Botox entspannt mimische Muskeln, die durch wiederholte Bewegungen Falten graben (z.B. Stirn, Zornesfalte, Krähenfüsse). Hyaluron hingegen ist ein natürlicher Filler, der statische Falten und Volumenverluste von unten auffüllt (z.B. Nasolabialfalte, Lippen).",
      },
    },
    {
      "@type": "Question",
      name: "Besteht die Gefahr eines maskenhaften oder starren Gesichts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Dipl. Arzt Awad Abuawad wendet feindosierte Injektionstechniken («Baby-Botox») an. Ihr Gesichtsausdruck bleibt lebendig, freundlich und natürlich beweglich.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange hält das Ergebnis einer Faltenbehandlung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Botox-Ergebnisse halten typischerweise 4 bis 6 Monate an. Hyaluron-Filler halten zwischen 9 und 18 Monaten. Durch regelmässige Auffrischungen stabilisiert sich das glatte Hautbild nachhaltig.",
      },
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
