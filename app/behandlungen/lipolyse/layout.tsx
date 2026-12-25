import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fett-weg-Spritze & Lipolyse Zürich | MedEsthec",
  description: "Fett-weg-Spritze (Injektionslipolyse) in Zürich Seefeld: Gezielte Fettreduktion ohne OP für Doppelkinn & Bauch ab CHF 300.– bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/lipolyse",
  },
  openGraph: {
    title: "Fett-weg-Spritze & Lipolyse Zürich | MedEsthec",
    description: "Fett-weg-Spritze (Injektionslipolyse) in Zürich Seefeld: Gezielte Fettreduktion ohne OP für Doppelkinn & Bauch ab CHF 300.– bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/lipolyse",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Fett-weg-Spritze (Lipolyse) in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fett-weg-Spritze & Lipolyse Zürich | MedEsthec",
    description: "Fett-weg-Spritze (Injektionslipolyse) in Zürich Seefeld: Gezielte Fettreduktion ohne OP für Doppelkinn & Bauch ab CHF 300.– bei Dipl. Arzt Abuawad.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/lipolyse#procedure", "name": "Fett-weg-Spritze (Lipolyse) in Zürich Seefeld", "description": "Fett-weg-Spritze (Injektionslipolyse) in Zürich Seefeld: Gezielte Fettreduktion ohne OP für Doppelkinn & Bauch ab CHF 300.– bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/lipolyse", "image": "https://www.med-esthec.ch/og-image.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Doppelkinn & Hängebäckchen", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Bauch & Unterbauchfett", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Flanken & Love Handles", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Reiterhosen & Oberschenkel", "price": "450", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet die Fett-weg-Spritze bei MedEsthec Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Kleine Zonen wie das Doppelkinn kosten ab CHF 300.– pro Sitzung. Grössere Körperzonen wie Bauch oder Flanken beginnen ab CHF 450.–. Bei Buchung einer 3er-Serie bieten wir attraktive Paketpreise."}}, {"@type": "Question", "name": "Wie viele Sitzungen sind für ein gutes Ergebnis nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Je nach Ausprägung des Fettgewebes empfehlen wir 2 bis 4 Sitzungen im Abstand von jeweils 4 bis 6 Wochen."}}, {"@type": "Question", "name": "Sind die Fettzellen dauerhaft weg?", "acceptedAnswer": {"@type": "Answer", "text": "Ja. Zerstörte Fettzellen können sich nicht neu bilden. Bei stabilem Körpergewicht bleibt das Ergebnis der Konturierung dauerhaft erhalten."}}, {"@type": "Question", "name": "Welche Nebenwirkungen können auftreten?", "acceptedAnswer": {"@type": "Answer", "text": "Schwellung, Rötung und ein Gefühl wie Muskelkater für 2 bis 5 Tage sind eine normale, erwünschte Reaktion, die den Entzündungs- und Fettabbauprozess signalisiert."}}, {"@type": "Question", "name": "Eignet sich die Lipolyse zur allgemeinen Gewichtsabnahme?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, die Fett-weg-Spritze ist kein Verfahren zur Gewichtsreduktion bei Adipositas, sondern dient ausschliesslich der gezielten Konturierung umschriebener Problemzonen."}}]};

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
