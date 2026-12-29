import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faltenbehandlung Zürich — Sanft ohne OP | MedEsthec",
  description:
    "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Hyaluron-Fillern für natürliche Frische ab CHF 450.– bei Dipl. Arzt Abuawad.",
  keywords: [
    "Faltenbehandlung Zürich",
    "Sanfte Faltenglättung Zürich",
    "Faltenbehandlung Seefeld",
    "Falten behandeln ohne OP Zürich",
    "Faltenglättung Zürich",
    "Faltenbehandlung Kosten Zürich",
    "Falten Arzt Zürich",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
  },
  openGraph: {
    title: "Faltenbehandlung Zürich — Ohne OP & Natürlich | MedEsthec",
    description:
      "Ganzheitliche Faltenbehandlung ohne OP mit Hyaluron in Zürich Seefeld ab CHF 450.–. Dipl. Arzt Awad Abuawad. Jetzt buchen.",
    url: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
    images: [{ url: "/beratung.webp", width: 1200, height: 630, alt: "Faltenbehandlung Zürich — MedEsthec" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/faltenbehandlung-zuerich#procedure",
  name: "Faltenbehandlung Zürich",
  alternateName: ["Sanfte Faltenglättung Seefeld", "Faltenglättung ohne OP Zürich"],
  description: "Ärztliche Faltenbehandlung mit Hyaluronsäure für natürliche Frische und sanfte Faltenglättung.",
  url: "https://www.med-esthec.ch/faltenbehandlung-zuerich",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Gesicht", "Mundwinkel"],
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
    { "@type": "Offer", name: "Faltenbehandlung Hyaluron", price: "450", priceCurrency: "CHF" },
  ],
};

const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Welche Methode eignet sich für meine Falten?", "acceptedAnswer": {"@type": "Answer", "text": "Das hängt von der Art der Falte ab: Statische Falten und Volumenverluste (Nasolabialfalten, Marionettenfalten) resultieren aus dem Absacken des Gewebes und werden mit Hyaluronsäure-Fillern sanft angehoben. Die passende Methode legen wir im ärztlichen Beratungsgespräch gemeinsam fest."}}, {"@type": "Question", "name": "Was kostet eine Faltenbehandlung in Zürich bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Faltenbehandlungen mit Hyaluron starten ab CHF 450.–. Alle Preise beinhalten eine ausführliche ärztliche Beratung sowie eine kostenlose Verlaufskontrolle nach 14 Tagen."}}, {"@type": "Question", "name": "Gibt es nach der Behandlung Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nach einer Behandlung mit Hyaluronsäure sind Sie in der Regel sofort wieder gesellschaftsfähig. Minimale Rötungen an den Einstichstellen klingen in der Regel innerhalb weniger Stunden ab und können bei Bedarf dezent überschminkt werden."}}, {"@type": "Question", "name": "Wie lange hält das Ergebnis einer Faltenbehandlung?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluron-Filler halten zwischen 9 und 18 Monaten."}}]};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
