import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biorevitalisierung Zürich — Skinbooster Glow | MedEsthec",
  description: "Biorevitalisierung & Skinbooster in Zürich Seefeld: Tiefenwirksame Feuchtigkeitsversorgung mit unvernetzter Hyaluronsäure für frischen Glow. Jetzt buchen.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/biorevitalisierung",
  },
  openGraph: {
    title: "Biorevitalisierung Zürich — Skinbooster Glow | MedEsthec",
    description: "Biorevitalisierung & Skinbooster in Zürich Seefeld: Tiefenwirksame Feuchtigkeitsversorgung mit unvernetzter Hyaluronsäure für frischen Glow. Jetzt buchen.",
    url: "https://www.med-esthec.ch/behandlungen/biorevitalisierung",
    images: [{ url: "/biorevitalisierung.webp", width: 1200, height: 630, alt: "Biorevitalisierung & Skinbooster in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biorevitalisierung Zürich — Skinbooster Glow | MedEsthec",
    description: "Biorevitalisierung & Skinbooster in Zürich Seefeld: Tiefenwirksame Feuchtigkeitsversorgung mit unvernetzter Hyaluronsäure für frischen Glow. Jetzt buchen.",
    images: ["/biorevitalisierung.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/biorevitalisierung#procedure", "name": "Biorevitalisierung & Skinbooster in Zürich Seefeld", "description": "Biorevitalisierung & Skinbooster in Zürich Seefeld: Tiefenwirksame Feuchtigkeitsversorgung mit unvernetzter Hyaluronsäure für frischen Glow. Jetzt buchen.", "url": "https://www.med-esthec.ch/behandlungen/biorevitalisierung", "image": "https://www.med-esthec.ch/biorevitalisierung.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Gesicht & Knitterfältchen", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Hals & Platysma", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Dekolleté Straffung", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Handrücken-Verjüngung", "price": "300", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was ist der Unterschied zwischen Biorevitalisierung und Hyaluron-Fillern?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluron-Filler bestehen aus vernetzter Hyaluronsäure und dienen dem gezielten Volumenaufbau (z.B. Lippen, Wangenknochen). Biorevitalisierer und Skinbooster bestehen aus unvernetzter oder schwach vernetzter Hyaluronsäure: Sie verändern keine Gesichtskonturen, sondern verbessern ausschliesslich die Hautqualität, Feuchtigkeit und Elastizität."}}, {"@type": "Question", "name": "Wie viele Behandlungen sind für ein optimales Ergebnis nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Wir empfehlen eine initiale Aufbaukur von 2 bis 3 Behandlungen im Abstand von ca. 4 Wochen. Danach genügt eine Auffrischung alle 6 Monate, um das strahlende Hautbild dauerhaft zu bewahren."}}, {"@type": "Question", "name": "Wann ist der Glow-Effekt sichtbar?", "acceptedAnswer": {"@type": "Answer", "text": "Ein erster Frische-Effekt zeigt sich oft schon nach wenigen Tagen. Die maximale Feuchtigkeitsbindung und Kollagenstimulation entfaltet sich nach ca. 2 bis 4 Wochen."}}, {"@type": "Question", "name": "Gibt es nach der Behandlung Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, Sie sind sofort wieder gesellschaftsfähig. Kleine Quaddeln an den Einstichstellen bilden sich innerhalb von 12 bis 24 Stunden von selbst zurück."}}, {"@type": "Question", "name": "Was kostet Biorevitalisierung in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Die Preise beginnen bei MedEsthec ab CHF 300.– pro Sitzung. Bei Profhilo® liegt der Sitzungspreis bei CHF 450.–."}}]};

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
