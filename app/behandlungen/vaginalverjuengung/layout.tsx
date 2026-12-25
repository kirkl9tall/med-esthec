import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vaginale Verjüngung Zürich — Schonend ohne OP | MedEsthec",
  description: "Nicht-operative vaginale Verjüngung in Zürich Seefeld: Schonende Behandlung zur Verbesserung von Gewebespannkraft und Elastizität bei MedEsthec.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/vaginalverjuengung",
  },
  openGraph: {
    title: "Vaginale Verjüngung Zürich — Schonend ohne OP | MedEsthec",
    description: "Nicht-operative vaginale Verjüngung in Zürich Seefeld: Schonende Behandlung zur Verbesserung von Gewebespannkraft und Elastizität bei MedEsthec.",
    url: "https://www.med-esthec.ch/behandlungen/vaginalverjuengung",
    images: [{ url: "/radiofrequenz.jpg", width: 1200, height: 630, alt: "Vaginale Verjüngung & Intimästhetik in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaginale Verjüngung Zürich — Schonend ohne OP | MedEsthec",
    description: "Nicht-operative vaginale Verjüngung in Zürich Seefeld: Schonende Behandlung zur Verbesserung von Gewebespannkraft und Elastizität bei MedEsthec.",
    images: ["/radiofrequenz.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/vaginalverjuengung#procedure", "name": "Vaginale Verjüngung & Intimästhetik in Zürich Seefeld", "description": "Nicht-operative vaginale Verjüngung in Zürich Seefeld: Schonende Behandlung zur Verbesserung von Gewebespannkraft und Elastizität bei MedEsthec.", "url": "https://www.med-esthec.ch/behandlungen/vaginalverjuengung", "image": "https://www.med-esthec.ch/radiofrequenz.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Gewebeerschlaffung nach Geburt", "price": "800", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Vaginale Trockenheit & Atrophie", "price": "800", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Milde Belastungsinkontinenz", "price": "800", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "3er-Paket Vorteilskur (Nrose)", "price": "21003", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine vaginale Verjüngung bei MedEsthec Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Einzelsitzung mit dem NEAUVIA Nrose-Protokoll kostet CHF 800.–. Eine vollständige 3er-Kur bieten wir für CHF 2'100.– an."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, das Nrose-Verfahren ist nicht-chirurgisch und vollkommen schmerzfrei. Es sind weder Schnitte noch Narkosen erforderlich."}}, {"@type": "Question", "name": "Gibt es Ausfallzeiten oder Einschränkungen?", "acceptedAnswer": {"@type": "Answer", "text": "Sie können sofort wieder arbeiten und leichten Aktivitäten nachgehen. Lediglich auf Geschlechtsverkehr, Saunabesuche und Baden sollte für 3 bis 5 Tage verzichtet werden."}}, {"@type": "Question", "name": "Wie viele Behandlungen sind nötig?", "acceptedAnswer": {"@type": "Answer", "text": "In der Regel empfehlen wir 2 bis 3 Sitzungen im Abstand von jeweils 3 bis 4 Wochen für ein langanhaltendes, spürbares Ergebnis."}}, {"@type": "Question", "name": "Hilft die Behandlung bei beginnender Blasenschwäche?", "acceptedAnswer": {"@type": "Answer", "text": "Ja, durch die thermische Gewebestraffung der Radiofrequenz und die Volumengebung der Hyaluronsäure wird der Beckenboden und das Gewebe um die Harnröhre spürbar gestützt, was leichte Belastungsinkontinenz deutlich mildert."}}]};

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
