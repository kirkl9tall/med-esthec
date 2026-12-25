import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mesotherapie Zürich — Frische und Anti-Aging | MedEsthec",
  description: "Mesotherapie in Zürich Seefeld: Frische-Kick & Tiefenhydratation mit Hyaluron & Vitaminen für Gesicht & Haare ab CHF 300.– bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/mesotherapie",
  },
  openGraph: {
    title: "Mesotherapie Zürich — Frische und Anti-Aging | MedEsthec",
    description: "Mesotherapie in Zürich Seefeld: Frische-Kick & Tiefenhydratation mit Hyaluron & Vitaminen für Gesicht & Haare ab CHF 300.– bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/mesotherapie",
    images: [{ url: "/mesotherapie.jpeg", width: 1200, height: 630, alt: "Mesotherapie in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mesotherapie Zürich — Frische und Anti-Aging | MedEsthec",
    description: "Mesotherapie in Zürich Seefeld: Frische-Kick & Tiefenhydratation mit Hyaluron & Vitaminen für Gesicht & Haare ab CHF 300.– bei Dipl. Arzt Abuawad.",
    images: ["/mesotherapie.jpeg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/mesotherapie#procedure", "name": "Mesotherapie in Zürich Seefeld", "description": "Mesotherapie in Zürich Seefeld: Frische-Kick & Tiefenhydratation mit Hyaluron & Vitaminen für Gesicht & Haare ab CHF 300.– bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/mesotherapie", "image": "https://www.med-esthec.ch/mesotherapie.jpeg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "MesoGlow & Gesichtskur", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Hals & Dekolleté Glättung", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "MesoHair gegen Haarausfall", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "3er-Kur Vorteilspaket", "price": "8003", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet Mesotherapie bei MedEsthec in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Einzelsitzung für Gesicht, Hals oder Kopfhaut kostet CHF 300.–. Eine empfohlene 3er-Kur bieten wir für CHF 800.– an."}}, {"@type": "Question", "name": "Wie hilft MesoHair gegen Haarausfall?", "acceptedAnswer": {"@type": "Answer", "text": "MesoHair schleust Vitamine der B-Gruppe, Zink, Aminosäuren und haarwuchsfördernde Peptide direkt an die Haarwurzeln. Dies stoppt den Haarausfall, stärkt die Haarstruktur und regt inaktive Follikel wieder zum Wachstum an."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Dank modernster Mikro-Nadeln und Betäubungscreme ist die Behandlung sehr gut verträglich und schmerzarm."}}, {"@type": "Question", "name": "Wie viele Sitzungen sind für sichtbare Resultate nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Für die Haut empfehlen wir eine Serie von 3 bis 4 Sitzungen alle 2 bis 3 Wochen. Bei Haarausfall sind meist 4 bis 6 Sitzungen ideal."}}, {"@type": "Question", "name": "Gibt es Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, Sie sind sofort wieder gesellschaftsfähig. Leichte Rötungen klingen nach wenigen Stunden ab."}}]};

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
