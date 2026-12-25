import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sculptra® Zürich — Biostimulator Kollagenaufbau | MedEsthec",
  description: "Sculptra® in Zürich Seefeld: Nachhaltiger Kollagenaufbau mit Poly-L-Milchsäure (PLLA) für natürliches Volumen & Straffung bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/sculptra",
  },
  openGraph: {
    title: "Sculptra® Zürich — Biostimulator Kollagenaufbau | MedEsthec",
    description: "Sculptra® in Zürich Seefeld: Nachhaltiger Kollagenaufbau mit Poly-L-Milchsäure (PLLA) für natürliches Volumen & Straffung bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/sculptra",
    images: [{ url: "/sculptra.webp", width: 1200, height: 630, alt: "Sculptra® (Poly-L-Milchsäure) in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sculptra® Zürich — Biostimulator Kollagenaufbau | MedEsthec",
    description: "Sculptra® in Zürich Seefeld: Nachhaltiger Kollagenaufbau mit Poly-L-Milchsäure (PLLA) für natürliches Volumen & Straffung bei Dipl. Arzt Abuawad.",
    images: ["/sculptra.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/sculptra#procedure", "name": "Sculptra® (Poly-L-Milchsäure) in Zürich Seefeld", "description": "Sculptra® in Zürich Seefeld: Nachhaltiger Kollagenaufbau mit Poly-L-Milchsäure (PLLA) für natürliches Volumen & Straffung bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/sculptra", "image": "https://www.med-esthec.ch/sculptra.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Wangen & Schläfen (Volumenaufbau)", "price": "6901", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Jawline & Hängebäckchen", "price": "690", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Full Face Beautification (2 Vials)", "price": "12002", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Dekolleté & Hände", "price": "690", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine Sculptra®-Behandlung in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "1 Vial Sculptra® kostet bei MedEsthec CHF 690.–. Für eine umfassende Gesichtsbehandlung bieten wir 2 Vials für CHF 1'200.– an."}}, {"@type": "Question", "name": "Wann sind die Ergebnisse sichtbar?", "acceptedAnswer": {"@type": "Answer", "text": "Sculptra® ist kein Sofort-Filler. Nach der Injektion wird die Trägerflüssigkeit nach wenigen Tagen resorbiert. Das eigentliche Ergebnis baut sich über 6 bis 12 Wochen durch körpereigene Kollagenbildung auf und verbessert sich stetig."}}, {"@type": "Question", "name": "Wie lange hält die Wirkung von Sculptra® an?", "acceptedAnswer": {"@type": "Answer", "text": "Klinische Studien belegen eine Haltbarkeit von bis zu 2 Jahren oder länger, da das neu gebildete Kollagengerüst natürlicher Teil Ihres Bindegewebes bleibt."}}, {"@type": "Question", "name": "Wie viele Sitzungen werden empfohlen?", "acceptedAnswer": {"@type": "Answer", "text": "In der Regel werden 2 bis 3 Sitzungen im Abstand von 6 bis 8 Wochen empfohlen, abhängig vom Grad des Volumenverlusts."}}, {"@type": "Question", "name": "Warum ist die 5-5-5 Massage nach der Behandlung so wichtig?", "acceptedAnswer": {"@type": "Answer", "text": "Die Massage (5 Minuten lang, 5 Mal am Tag, für 5 Tage) stellt sicher, dass sich die PLLA-Mikropartikel vollkommen gleichmässig im Gewebe verteilen und verhindert Knötchenbildung."}}]};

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
