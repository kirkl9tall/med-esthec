import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laser Haarentfernung Zürich — Dauerhaft glatt | MedEsthec",
  description: "Laser-Haarentfernung in Zürich Seefeld: Dauerhafte & sanfte Haarentfernung mit modernem Diodenlaser EpilMe ab CHF 80.–. Jetzt Termin vereinbaren.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/haarentfernung",
  },
  openGraph: {
    title: "Laser Haarentfernung Zürich — Dauerhaft glatt | MedEsthec",
    description: "Laser-Haarentfernung in Zürich Seefeld: Dauerhafte & sanfte Haarentfernung mit modernem Diodenlaser EpilMe ab CHF 80.–. Jetzt Termin vereinbaren.",
    url: "https://www.med-esthec.ch/behandlungen/haarentfernung",
    images: [{ url: "/laser_haarentfernung.jpg", width: 1200, height: 630, alt: "Dauerhafte Laser-Haarentfernung in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laser Haarentfernung Zürich — Dauerhaft glatt | MedEsthec",
    description: "Laser-Haarentfernung in Zürich Seefeld: Dauerhafte & sanfte Haarentfernung mit modernem Diodenlaser EpilMe ab CHF 80.–. Jetzt Termin vereinbaren.",
    images: ["/laser_haarentfernung.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/haarentfernung#procedure", "name": "Dauerhafte Laser-Haarentfernung in Zürich Seefeld", "description": "Laser-Haarentfernung in Zürich Seefeld: Dauerhafte & sanfte Haarentfernung mit modernem Diodenlaser EpilMe ab CHF 80.–. Jetzt Termin vereinbaren.", "url": "https://www.med-esthec.ch/behandlungen/haarentfernung", "image": "https://www.med-esthec.ch/laser_haarentfernung.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Gesicht (Oberlippe / Kinn / Bartlinie)", "price": "80", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Achseln (beidseits)", "price": "120", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Bikinizone & Intimbereich (Hollywood)", "price": "160", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Beine (komplett) & Rücken", "price": "350", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Wie viele Sitzungen sind für eine dauerhafte Haarentfernung nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Da der Laser nur Haare in der aktiven Wachstumsphase (Anagenphase) dauerhaft zerstören kann, sind in der Regel 6 bis 8 Sitzungen im Abstand von 4 bis 8 Wochen erforderlich, um bis zu 95 % aller Haare dauerhaft zu entfernen."}}, {"@type": "Question", "name": "Ist die Behandlung mit dem EpilMe Diodenlaser schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Dank der integrierten Hochleistungs-Kontaktkühlung ist die Behandlung sehr schmerzarm. Die meisten Patienten spüren lediglich ein leichtes Prickeln oder kurze Wärmeimpulse."}}, {"@type": "Question", "name": "Was muss ich vor der Laserbehandlung beachten?", "acceptedAnswer": {"@type": "Answer", "text": "Das Behandlungsareal sollte ca. 24 Stunden vor dem Termin gründlich rasiert werden. Mindestens 3 bis 4 Wochen vor der Behandlung sollten Sie auf Zupfen, Epilieren oder Waxing verzichten, damit die Haarwurzel intakt ist. Auch intensive Sonnenbäder und Solariumbesuche sollten vermieden werden."}}, {"@type": "Question", "name": "Kommen die Haare nach einigen Jahren wieder zurück?", "acceptedAnswer": {"@type": "Answer", "text": "Haarfollikel, die durch den Diodenlaser zerstört wurden, können keine Haare mehr produzieren. Das Ergebnis ist dauerhaft. Gelegentlich können durch hormonelle Umstellungen (z.B. Schwangerschaft, Wechseljahre) neue, feine Härchen aktiviert werden, die mit einer einzelnen Refresher-Sitzung rasch entfernt werden."}}, {"@type": "Question", "name": "Was kostet Laser-Haarentfernung bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Kleine Zonen wie die Oberlippe kosten ab CHF 80.–, Achseln CHF 120.–, Bikinizone ab CHF 160.– und ganze Beine CHF 400.– pro Sitzung. Bei Buchung eines 5er- oder 8er-Pakets profitieren Sie von attraktiven Paketpreisen."}}]};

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
