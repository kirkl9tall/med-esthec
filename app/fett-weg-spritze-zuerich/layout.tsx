import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fett-weg-Spritze Zürich — Fettabbau ohne OP | MedEsthec",
  description:
    "Fett-weg-Spritze in Zürich Seefeld: Gezielte Injektionslipolyse gegen Doppelkinn, Bauch & Hüften ab CHF 300.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "Fett-weg-Spritze Zürich",
    "Fettwegspritze Zürich",
    "Fett-weg-Spritze Seefeld",
    "Doppelkinn wegspritzen Zürich",
    "Injektionslipolyse Zürich",
    "Fettabbau ohne OP Zürich",
    "Fett weg Spritze Kosten Zürich",
    "Fett-weg-Spritze Arzt Zürich",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/fett-weg-spritze-zuerich",
  },
  openGraph: {
    title: "Fett-weg-Spritze Zürich — Fettabbau ohne OP | MedEsthec",
    description:
      "Gezielte Fettreduktion an Doppelkinn, Bauch & Hüften ab CHF 300.– bei MedEsthec in Zürich Seefeld. Dipl. Arzt Awad Abuawad. Jetzt buchen.",
    url: "https://www.med-esthec.ch/fett-weg-spritze-zuerich",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Fett-weg-Spritze Zürich — MedEsthec" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/fett-weg-spritze-zuerich#procedure",
  name: "Fett-weg-Spritze (Injektionslipolyse) Zürich",
  alternateName: ["Fettwegspritze Zürich", "Injektionslipolyse Seefeld", "Doppelkinn Fett-weg-Spritze"],
  description: "Gezielte Injektionslipolyse zur dauerhaften Reduktion lokaler Fettdepots an Doppelkinn, Bauch, Flanken und Oberschenkeln ohne chirurgischen Eingriff.",
  url: "https://www.med-esthec.ch/fett-weg-spritze-zuerich",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Doppelkinn", "Bauch", "Hüften", "Oberschenkel", "Oberarme"],
  provider: {
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic",
    name: "MedEsthec Zürich",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Seefeldstrasse 187",
      addressLocality: "Zürich",
      postalCode: "8008",
      addressCountry: "CH",
    },
    telephone: "+41442440990",
  },
  offers: [
    { "@type": "Offer", name: "Fett-weg-Spritze (1 Areal)", price: "300", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie viel kostet die Fett-weg-Spritze in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für eine Behandlung mit der Fett-weg-Spritze (Injektionslipolyse) beginnen ab CHF 300.– pro Sitzung für kleinere Areale wie das Doppelkinn. Für grössere Areale (Bauch, Flanken) wird das Honorar nach Behandlungsaufwand berechnet.",
      },
    },
    {
      "@type": "Question",
      name: "Wie viele Sitzungen sind für ein sichtbares Ergebnis nötig?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In den meisten Fällen sind 2 bis 4 Sitzungen im Abstand von jeweils 4 bis 6 Wochen erforderlich, um das gewünschte Fettabbauergebnis zu erreichen.",
      },
    },
    {
      "@type": "Question",
      name: "Sind die abgebauten Fettzellen dauerhaft weg?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja. Die durch Phosphatidylcholin und Desoxycholsäure aufgelösten Fettzellen werden über das Lymphsystem und die Leber endgültig abtransportiert und bilden sich bei gleichbleibendem Körpergewicht nicht neu.",
      },
    },
    {
      "@type": "Question",
      name: "Welche Nebenwirkungen treten nach der Fett-weg-Spritze auf?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Rötung, Schwellung sowie ein leichtes Druckgefühl oder Muskelkater-Gefühl für 2 bis 4 Tage sind eine erwünschte Reaktion, die den beginnenden Entzündungs- und Fettabbauprozess anzeigt.",
      },
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
