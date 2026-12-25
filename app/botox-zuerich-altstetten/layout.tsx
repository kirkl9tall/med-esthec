import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Botox Zürich Altstetten — Faltenbehandlung | MedEsthec",
  description:
    "Botox in Zürich Altstetten (Badenerstrasse 621): Ärztliche Faltenbehandlung mit Botulinumtoxin ab CHF 250.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "Botox Zürich Altstetten",
    "Botox Altstetten",
    "Faltenbehandlung Zürich Altstetten",
    "Botox 8048 Zürich",
    "Ästhetische Medizin Altstetten",
    "Masseter Botox Altstetten",
    "Zornesfalte Altstetten",
    "Botox Badenerstrasse 621",
    "Falten unterspritzen Altstetten",
    "Botox Praxis Zürich West",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/botox-zuerich-altstetten",
  },
  openGraph: {
    title: "Botox Zürich Altstetten — Faltenbehandlung | MedEsthec",
    description:
      "Ärztliche Botox-Faltenbehandlung in Zürich Altstetten (Badenerstrasse 621): Natürliche Frische ab CHF 250.–. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/botox-zuerich-altstetten",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Botox Behandlung Zürich Altstetten — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Botox Zürich Altstetten — Faltenbehandlung MedEsthec",
    description: "Botox in Zürich Altstetten bei Dipl. Arzt Awad Abuawad. Natürliche Ergebnisse. Badenerstrasse 621.",
    images: ["/botox.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/botox-zuerich-altstetten#procedure",
  name: "Botox Behandlung Zürich Altstetten",
  alternateName: ["Faltenbehandlung Altstetten", "Botulinumtoxin Injektion Zürich Altstetten", "Botox 8048 Zürich"],
  description:
    "Ärztliche Faltenglättung mit Botulinumtoxin an der Badenerstrasse 621 in Zürich Altstetten (Kreis 9). Zornesfalte, Stirnfalten, Krähenfüsse und Masseter-Behandlung durch Dipl. Arzt Awad Abuawad in den Praxisräumlichkeiten Altstetten.",
  url: "https://www.med-esthec.ch/botox-zuerich-altstetten",
  image: "https://www.med-esthec.ch/botox.jpeg",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Zornesfalte", "Stirn", "Krähenfüsse", "Masseter", "Achseln"],
  howPerformed: "Präzise Mikro-Injektionen von Botulinumtoxin in die mimische Muskulatur mit feinsten Spezialkanülen.",
  followup: "Kontrolltermin nach 14 Tagen inklusive.",
  provider: {
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic-altstetten",
    name: "MedEsthec Standort Zürich Altstetten",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badenerstrasse 621",
      addressLocality: "Zürich",
      postalCode: "8048",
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
    { "@type": "Offer", name: "Botox 1 Zone Altstetten (z.B. Zornesfalte)", price: "250", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 2 Zonen Altstetten", price: "450", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 3 Zonen Altstetten (Full Face)", price: "550", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Masseter Botox Altstetten (Zähneknirschen)", price: "500", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.med-esthec.ch/botox-zuerich-altstetten#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wo genau in Zürich Altstetten wird die Botox-Behandlung durchgeführt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Behandlungen finden an der Badenerstrasse 621 in 8048 Zürich statt (in den Räumlichkeiten der Hausarztpraxis Altstetten). Der Standort ist hervorragend angebunden: Tramlinie 2 (Haltestelle Farbhof oder Lindenplatz) sowie Buslinie 31 halten wenige Schritte entfernt.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet Botox am Standort Zürich Altstetten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Tarife sind identisch transparent wie an unserem Hauptstandort: 1 Zone (z.B. Zornesfalte) kostet CHF 250.–, 2 Zonen kosten CHF 450.– und 3 Zonen kosten CHF 550.–. Die Masseter-Behandlung gegen Zähneknirschen und zur Gesichtsverschlankung liegt bei CHF 500.–.",
      },
    },
    {
      "@type": "Question",
      name: "Wer führt die Injektionen in Altstetten durch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Alle Injektionen werden persönlich durch Dipl. Arzt Awad Abuawad (Facharzt für Allgemeinmedizin FMH mit langjähriger Spezialisierung auf ästhetische Medizin) durchgeführt. Sie geniessen höchste Schweizer Behandlungsstandards und fundierte anatomische Sicherheit.",
      },
    },
    {
      "@type": "Question",
      name: "Wie läuft ein Botox-Termin in Altstetten ab?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nach einer kurzen individuellen Beratung und Mimik-Analyse werden die Injektionspunkte sanft desinfiziert und markiert. Die Injektion mit mikrofeinen Nadeln dauert ca. 10 bis 15 Minuten. Sie können direkt danach wieder an Ihren Arbeitsplatz oder nach Hause zurückkehren.",
      },
    },
    {
      "@type": "Question",
      name: "Muss ich in Altstetten lange im Voraus buchen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Termine können bequem und rund um die Uhr über unser Online-Buchungssystem reserviert werden. Durch die flexible Praxisorganisation in Altstetten sind oft auch kurzfristige Termine innerhalb weniger Tage verfügbar.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/botox-zuerich-altstetten#breadcrumb",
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
      name: "Botox Zürich Altstetten",
      item: "https://www.med-esthec.ch/botox-zuerich-altstetten",
    },
  ],
};

export default function BotoxAltstettenLayout({ children }: { children: React.ReactNode }) {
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
