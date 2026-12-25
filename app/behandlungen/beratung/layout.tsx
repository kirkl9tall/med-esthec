import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ärztliche Beratung Ästhetische Medizin Zürich | MedEsthec",
  description: "Ausführliche Beratung für ästhetische Medizin in Zürich Seefeld bei Dipl. Arzt Abuawad. Individueller Behandlungsplan ohne OP. Jetzt Termin buchen.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/beratung",
  },
  openGraph: {
    title: "Ärztliche Beratung Ästhetische Medizin Zürich | MedEsthec",
    description: "Ausführliche Beratung für ästhetische Medizin in Zürich Seefeld bei Dipl. Arzt Abuawad. Individueller Behandlungsplan ohne OP. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/behandlungen/beratung",
    images: [{ url: "/beratung.webp", width: 1200, height: 630, alt: "Ärztliche Beratung für Ästhetische Medizin in Zürich — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ärztliche Beratung Ästhetische Medizin Zürich | MedEsthec",
    description: "Ausführliche Beratung für ästhetische Medizin in Zürich Seefeld bei Dipl. Arzt Abuawad. Individueller Behandlungsplan ohne OP. Jetzt Termin buchen.",
    images: ["/beratung.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/beratung#procedure", "name": "Ärztliche Beratung für Ästhetische Medizin in Zürich", "description": "Ausführliche Beratung für ästhetische Medizin in Zürich Seefeld bei Dipl. Arzt Abuawad. Individueller Behandlungsplan ohne OP. Jetzt Termin buchen.", "url": "https://www.med-esthec.ch/behandlungen/beratung", "image": "https://www.med-esthec.ch/beratung.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Ganzheitliche Gesichtsanalyse", "price": "100", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Dermatologische Hautstrukturanalyse", "price": "150", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Individueller Behandlungsplan", "price": "150", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Aufklärung über Risiken & Nachsorge", "price": "150", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Wie viel kostet das Beratungsgespräch bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Die Erstberatung kostet CHF 100.–. Wenn Sie innerhalb von 30 Tagen eine Behandlung buchen, wird dieser Betrag vollständig auf Ihre Behandlungskosten angerechnet, sodass die Beratung für Sie de facto kostenlos ist."}}, {"@type": "Question", "name": "Wie lange dauert der Beratungstermin?", "acceptedAnswer": {"@type": "Answer", "text": "Wir reservieren in der Regel 30 bis 45 Minuten für Sie, damit genügend Zeit bleibt, um alle Ihre Fragen in Ruhe und ohne Zeitdruck zu beantworten."}}, {"@type": "Question", "name": "Kann eine Behandlung direkt im Anschluss an die Beratung durchgeführt werden?", "acceptedAnswer": {"@type": "Answer", "text": "Ja, bei Behandlungen wie Botox, Mesotherapie oder kleineren Hyaluron-Arealen ist eine direkte Durchführung nach der Beratung häufig möglich. Bitte erwähnen Sie diesen Wunsch bei der Terminbuchung."}}, {"@type": "Question", "name": "Wer führt die Beratung durch?", "acceptedAnswer": {"@type": "Answer", "text": "Alle Beratungsgespräche werden persönlich von Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH, Spezialisierung auf ästhetische Medizin) geleitet."}}, {"@type": "Question", "name": "Muss ich mich am Tag der Beratung direkt entscheiden?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, keineswegs. Wir legen grossen Wert auf Bedenkzeit. Sie erhalten Ihren Behandlungsplan und können in aller Ruhe zu Hause entscheiden."}}]};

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
