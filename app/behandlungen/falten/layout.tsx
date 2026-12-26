import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faltenbehandlung Zürich — Hyaluron & mehr | MedEsthec",
  description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Hyaluron-Fillern für natürliche Resultate ab CHF 450.– bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/falten",
  },
  openGraph: {
    title: "Faltenbehandlung Zürich — Hyaluron & mehr | MedEsthec",
    description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Hyaluron-Fillern für natürliche Resultate ab CHF 450.– bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/falten",
    images: [{ url: "/beratung.webp", width: 1200, height: 630, alt: "Faltenbehandlung ohne OP in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faltenbehandlung Zürich — Hyaluron & mehr | MedEsthec",
    description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Hyaluron-Fillern für natürliche Resultate ab CHF 450.– bei Dipl. Arzt Abuawad.",
    images: ["/beratung.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/falten#procedure", "name": "Faltenbehandlung ohne OP in Zürich Seefeld", "description": "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Hyaluron-Fillern für natürliche Resultate ab CHF 450.– bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/falten", "image": "https://www.med-esthec.ch/beratung.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Nasolabial- & Marionettenfalten", "price": "450", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine Faltenbehandlung in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Faltenauffüllungen mit Hyaluronsäure beginnen ab CHF 450.–."}}, {"@type": "Question", "name": "Wann wird Hyaluron zur Faltenbehandlung eingesetzt?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluron wird bei statischen Falten und Gewebeverlusten im mittleren und unteren Gesichtsbereich eingesetzt (Nasolabialfalten, Mundwinkel, Lippen)."}}, {"@type": "Question", "name": "Wann ist das Ergebnis sichtbar und wie lange hält es?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluron-Ergebnisse sind sofort sichtbar und halten 9 bis 18 Monate."}}, {"@type": "Question", "name": "Gibt es nach der Faltenbehandlung Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nach einer Behandlung mit Hyaluronsäure sind Sie in der Regel sofort wieder gesellschaftsfähig. Kleine Rötungen klingen nach 1 bis 2 Stunden ab."}}]};

export default function Layout({ children }: { children: React.ReactNode }) {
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
