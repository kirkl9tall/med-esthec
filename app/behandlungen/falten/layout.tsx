import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faltenbehandlung Zürich — Botox & Hyaluron | MedEsthec",
  description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Botox & Hyaluron-Fillern für natürliche Resultate ab CHF 250.– bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/falten",
  },
  openGraph: {
    title: "Faltenbehandlung Zürich — Botox & Hyaluron | MedEsthec",
    description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Botox & Hyaluron-Fillern für natürliche Resultate ab CHF 250.– bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/falten",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Faltenbehandlung ohne OP in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faltenbehandlung Zürich — Botox & Hyaluron | MedEsthec",
    description: "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Botox & Hyaluron-Fillern für natürliche Resultate ab CHF 250.– bei Dipl. Arzt Abuawad.",
    images: ["/botox.jpeg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/falten#procedure", "name": "Faltenbehandlung ohne OP in Zürich Seefeld", "description": "Faltenbehandlung in Zürich Seefeld: Sanfte Faltenglättung mit Botox & Hyaluron-Fillern für natürliche Resultate ab CHF 250.– bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/falten", "image": "https://www.med-esthec.ch/botox.jpeg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Glabellafalte (Zornesfalte)", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Stirn- & Denkerfalten", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Krähenfüsse (Lachfalten)", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Nasolabial- & Marionettenfalten", "price": "450", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine Faltenbehandlung in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Botox-Behandlungen für eine Zone (z.B. Zornesfalte) beginnen ab CHF 250.–. Zwei Zonen kosten CHF 450.–, drei Zonen CHF 550.–. Faltenauffüllungen mit Hyaluronsäure beginnen ab CHF 450.–."}}, {"@type": "Question", "name": "Welche Methode eignet sich besser: Botox oder Hyaluron?", "acceptedAnswer": {"@type": "Answer", "text": "Botox eignet sich hervorragend für dynamische Mimikfalten im oberen Gesichtsbereich (Zornesfalte, Stirn, Krähenfüsse). Hyaluron wird bei statischen Falten und Gewebeverlusten im mittleren und unteren Gesichtsbereich eingesetzt (Nasolabialfalten, Mundwinkel, Lippen)."}}, {"@type": "Question", "name": "Wann ist das Ergebnis sichtbar und wie lange hält es?", "acceptedAnswer": {"@type": "Answer", "text": "Bei Botox setzt die Entspannung nach 3 bis 5 Tagen ein und hält 4 bis 6 Monate an. Hyaluron-Ergebnisse sind sofort sichtbar und halten 9 bis 18 Monate."}}, {"@type": "Question", "name": "Besteht das Risiko eines starren Gesichtsausdrucks?", "acceptedAnswer": {"@type": "Answer", "text": "Nein. Wir praktizieren 'Baby-Botox' und setzen auf feine Mikrodosierungen. Ihre Mimik bleibt vollkommen lebendig und sympathisch."}}, {"@type": "Question", "name": "Gibt es nach der Faltenbehandlung Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, Sie sind sofort wieder gesellschaftsfähig ('Lunchtime Treatment'). Kleine Rötungen klingen nach 1 bis 2 Stunden ab."}}]};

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
