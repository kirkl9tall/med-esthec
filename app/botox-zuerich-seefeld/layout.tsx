import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Botox Zürich Seefeld — Faltenbehandlung | MedEsthec",
  description:
    "Botox in Zürich Seefeld bei MedEsthec (Seefeldstrasse 187): Natürliche Faltenbehandlung ab CHF 250.– durch Dipl. Arzt Abuawad. Jetzt Termin buchen.",
  keywords: [
    "Botox Zürich Seefeld",
    "Botox Seefeld",
    "Faltenbehandlung Zürich Seefeld",
    "Botox 8008 Zürich",
    "Masseter Botox Seefeld",
    "Zornesfalte Botox Zürich",
    "Botox Seefeldstrasse 187",
    "Ästhetische Medizin Zürich Seefeld",
    "Botox Preise Zürich Seefeld",
    "Botox Praxis Seefeld",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/botox-zuerich-seefeld",
  },
  openGraph: {
    title: "Botox Zürich Seefeld — Natürliche Faltenbehandlung | MedEsthec",
    description:
      "Ärztliche Botox-Behandlung in Zürich Seefeld: Zornesfalte, Stirn, Krähenfüsse & Masseter ab CHF 250.–. Seefeldstrasse 187, 8008 Zürich. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/botox-zuerich-seefeld",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Botox Behandlung Zürich Seefeld — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Botox Zürich Seefeld — Faltenbehandlung MedEsthec",
    description: "Botox in Zürich Seefeld bei Dipl. Arzt Awad Abuawad. Natürliche Ergebnisse ohne frozen look. Seefeldstrasse 187.",
    images: ["/botox.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/botox-zuerich-seefeld#procedure",
  name: "Botox Behandlung Zürich Seefeld",
  alternateName: ["Faltenbehandlung Seefeld", "Botulinumtoxin Injektion Zürich Seefeld", "Botox Seefeld"],
  description:
    "Ärztliche Faltenglättung mit Botulinumtoxin an der Seefeldstrasse 187 im Zürcher Seefeld (Kreis 8). Behandlung von Zornesfalte, Stirnfalten, Krähenfüssen, Masseter (Bruxismus) und Hyperhidrose durch Dipl. Arzt Awad Abuawad.",
  url: "https://www.med-esthec.ch/botox-zuerich-seefeld",
  image: "https://www.med-esthec.ch/botox.jpeg",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Zornesfalte", "Stirn", "Krähenfüsse", "Masseter", "Achseln"],
  howPerformed: "Präzise Mikro-Injektionen von Botulinumtoxin A in die mimische Muskulatur mit feinsten Spezialkanülen.",
  followup: "Kostenlose Kontrollkonsultation nach 14 Tagen zur optimalen Feinabstimmung.",
  provider: {
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic",
    name: "MedEsthec Zürich Seefeld",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Seefeldstrasse 187",
      addressLocality: "Zürich",
      postalCode: "8008",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    telephone: "+41 44 244 09 90",
  },
  performer: {
    "@type": "Physician",
    "@id": "https://www.med-esthec.ch/#dr-awad-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    jobTitle: "Praxisleitung & Facharzt für Allgemeinmedizin FMH, Ästhetische Medizin",
  },
  offers: [
    { "@type": "Offer", name: "Botox 1 Zone (z.B. Zornesfalte)", price: "250", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 2 Zonen (z.B. Stirn & Zornesfalte)", price: "450", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 3 Zonen (Full Face Glättung)", price: "550", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Masseter Botox (Zähneknirschen & Gesichtsverschlankung)", price: "500", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.med-esthec.ch/botox-zuerich-seefeld#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was kostet eine Botox-Behandlung in Zürich Seefeld bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für eine Botox-Behandlung in unserer Praxis an der Seefeldstrasse 187 beginnen bei CHF 250.– für eine Zone (z.B. Zornesfalte). Zwei Zonen kosten CHF 450.– und drei Zonen (Stirn, Zornesfalte, Krähenfüsse) CHF 550.–. Eine gezielte Masseter-Behandlung gegen Zähneknirschen oder zur Gesichtsverschlankung liegt bei CHF 500.–.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange hält die Wirkung von Botox an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die glättende Wirkung setzt nach 3 bis 5 Tagen ein und erreicht nach rund 10 bis 14 Tagen ihr volles Ergebnis. Bei den meisten Patientinnen und Patienten hält der Effekt 4 bis 6 Monate an. Bei regelmässiger Auffrischung entspannt sich die Muskulatur nachhaltig, sodass die Behandlungsabstände oft verlängert werden können.",
      },
    },
    {
      "@type": "Question",
      name: "Besteht bei Botox die Gefahr eines unnatürlichen «Frozen Look»?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. In unserer Praxis im Zürcher Seefeld verfolgt Dipl. Arzt Awad Abuawad das Prinzip des «Baby-Botox» und der mikrodosierten Präzision: Die natürliche Mimik und Ihre individuelle Ausdruckskraft bleiben vollständig erhalten. Ziel ist ein erholter, frischer Look ohne maskenhafte Starre.",
      },
    },
    {
      "@type": "Question",
      name: "Wie erreiche ich die Praxis MedEsthec im Seefeld mit dem ÖV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Praxis befindet sich an der Seefeldstrasse 187 in 8008 Zürich. Sie erreichen uns bequem mit den Tramlinien 2 und 4 (Haltestellen Fröhlichstrasse oder Wildbach) sowie über den nahegelegenen Bahnhof Tiefenbrunnen. Für Autofahrer stehen öffentliche Parkplätze in der blauen und weissen Zone des Seefeld-Quartiers zur Verfügung.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es nach der Botox-Injektion Ausfallzeiten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein, Sie sind unmittelbar nach der Behandlung wieder gesellschaftsfähig und können Ihren gewohnten Tagesablauf fortsetzen («Lunchtime Treatment»). Leichte Rötungen an den Einstichstellen klingen meist innerhalb von 30 Minuten ab. Auf intensiven Sport, Sauna und Solarium sollte für 24 Stunden verzichtet werden.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/botox-zuerich-seefeld#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Startseite",
      item: "https://www.med-esthec.ch",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Behandlungen",
      item: "https://www.med-esthec.ch/behandlungen",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Botox Zürich Seefeld",
      item: "https://www.med-esthec.ch/botox-zuerich-seefeld",
    },
  ],
};

export default function BotoxSeefeldLayout({ children }: { children: React.ReactNode }) {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
