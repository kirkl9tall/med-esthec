import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Juläine Biostimulator Zürich — Kollagenaufbau | MedEsthec",
  description: "Juläine Biostimulatoren in Zürich Seefeld: Natürliche Hautregeneration und Kollagenstimulation mit Polynukleotiden & Polymilchsäure ohne OP. Mehr erfahren.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/julaine",
  },
  openGraph: {
    title: "Juläine Biostimulator Zürich — Kollagenaufbau | MedEsthec",
    description: "Juläine Biostimulatoren in Zürich Seefeld: Natürliche Hautregeneration und Kollagenstimulation mit Polynukleotiden & Polymilchsäure ohne OP. Mehr erfahren.",
    url: "https://www.med-esthec.ch/behandlungen/julaine",
    images: [{ url: "/julaine.webp", width: 1200, height: 630, alt: "Juläine Biostimulatoren in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Juläine Biostimulator Zürich — Kollagenaufbau | MedEsthec",
    description: "Juläine Biostimulatoren in Zürich Seefeld: Natürliche Hautregeneration und Kollagenstimulation mit Polynukleotiden & Polymilchsäure ohne OP. Mehr erfahren.",
    images: ["/julaine.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/julaine#procedure", "name": "Juläine Biostimulatoren in Zürich Seefeld", "description": "Juläine Biostimulatoren in Zürich Seefeld: Natürliche Hautregeneration und Kollagenstimulation mit Polynukleotiden & Polymilchsäure ohne OP. Mehr erfahren.", "url": "https://www.med-esthec.ch/behandlungen/julaine", "image": "https://www.med-esthec.ch/julaine.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Wangen & Mittelgesicht", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Unterkieferkante & Hals", "price": "500", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Dekolleté Straffung", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Kombination mit Sculptra®", "price": "150", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was ist der Unterschied zwischen Juläine und herkömmlichen Fillern?", "acceptedAnswer": {"@type": "Answer", "text": "Klassische Hyaluronsäure-Filler füllen Falten sofort mechanisch auf, bauen sich aber nach 9–12 Monaten wieder ab. Juläine hingegen ist ein Biostimulator: Es regt den Körper an, eigenes Kollagen und Elastin nachzubilden. Das Ergebnis ist vollkommen natürlich und hält bis zu 2 Jahre an."}}, {"@type": "Question", "name": "Wann sind die Ergebnisse von Juläine sichtbar?", "acceptedAnswer": {"@type": "Answer", "text": "Da die körpereigene Kollagenbildung Zeit benötigt, entwickeln sich die Ergebnisse schrittweise über 4 bis 8 Wochen. Die Haut wird fühlbar dichter, elastischer und straffer."}}, {"@type": "Question", "name": "Wie viele Sitzungen werden empfohlen?", "acceptedAnswer": {"@type": "Answer", "text": "Für ein optimales Ergebnis empfehlen wir eine Kur von 2 bis 3 Behandlungen im Abstand von ca. 6 bis 8 Wochen."}}, {"@type": "Question", "name": "Was kostet Juläine bei MedEsthec Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Die Behandlungspreise beginnen ab CHF 450.– pro Sitzung, abhängig von der Grösse des Behandlungsareals und der verwendeten Produktmenge."}}, {"@type": "Question", "name": "Gibt es Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Es gibt kaum Ausfallzeiten. Leichte Schwellungen oder minimale Blutergüsse an den Einstichstellen klingen nach 1 bis 3 Tagen ab."}}]};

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
