import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyaluron Zürich Seefeld — Lippen und Filler | MedEsthec",
  description:
    "Hyaluron & Lippenunterspritzung in Zürich Seefeld: Natürliches Lippenvolumen & Wangenaufbau bei Dipl. Arzt Awad Abuawad. Jetzt Termin vereinbaren.",
  keywords: [
    "Hyaluron Zürich Seefeld",
    "Lippen aufspritzen Zürich Seefeld",
    "Filler Zürich Seefeld",
    "Hyaluron 8008 Zürich",
    "Jawline Unterspritzung Seefeld",
    "Wangenaufbau Hyaluron Seefeld",
    "Nasolabialfalte unterspritzen Zürich",
    "Hyaluron Seefeldstrasse 187",
    "Lippen aufspritzen natürlich Zürich",
    "Filler Praxis Zürich Seefeld",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/hyaluron-zuerich-seefeld",
  },
  openGraph: {
    title: "Hyaluron & Lippen aufspritzen Zürich Seefeld | MedEsthec",
    description:
      "Natürliche Lippen & harmonische Gesichtskonturen mit Premium-Hyaluronsäure im Zürcher Seefeld. Seefeldstrasse 187. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/hyaluron-zuerich-seefeld",
    images: [{ url: "/hyaluron.jpg", width: 1200, height: 630, alt: "Hyaluron Behandlung Zürich Seefeld — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyaluron & Lippenunterspritzung Zürich Seefeld | MedEsthec",
    description: "Premium-Hyaluron im Zürcher Seefeld: Lippen, Jawline, Wangen. Dipl. Arzt Awad Abuawad.",
    images: ["/hyaluron.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/hyaluron-zuerich-seefeld#procedure",
  name: "Hyaluron Filler & Lippenunterspritzung Zürich Seefeld",
  alternateName: ["Lippen aufspritzen Seefeld", "Hyaluronsäure Zürich Seefeld", "Filler Unterspritzung Seefeld"],
  description:
    "Ärztliche, sanfte Faltenglättung und Konturierung mit Premium-Hyaluronsäure an der Seefeldstrasse 187 im Zürcher Seefeld (Kreis 8). Lippenaufbau, Jawline, Wangenknochen und Nasolabialfalten durch Dipl. Arzt Awad Abuawad.",
  url: "https://www.med-esthec.ch/hyaluron-zuerich-seefeld",
  image: "https://www.med-esthec.ch/hyaluron.jpg",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Lippen", "Jawline", "Wangen", "Kinn", "Nasolabialfalten", "Marionettenfalten"],
  howPerformed: "Schmerzarme Injektion von biokompatibler vernetzter Hyaluronsäure mittels feiner Nadel oder stumpfer Mikrokanüle.",
  followup: "Kontrolltermin nach 14 Tagen zur Beurteilung des perfekten Einheilungsergebnisses.",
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
    { "@type": "Offer", name: "Lippenaufbau / Lippenkontur 0.5 – 1.0 ml", price: "350", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Wangenaufbau & Mittelgesichtsharmonisierung", price: "450", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Jawline & Kinnkonturierung", price: "490", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Nasolabialfalten Unterspritzung", price: "390", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.med-esthec.ch/hyaluron-zuerich-seefeld#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie viel kostet Lippen aufspritzen oder Hyaluron in Zürich Seefeld?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Preise für Hyaluron-Behandlungen bei MedEsthec an der Seefeldstrasse 187 richten sich nach dem benötigten Volumen und dem Behandlungsareal. Ein dezenter Lippenaufbau beginnt ab CHF 350.–. Konturierungen von Wangen, Jawline oder Kinn liegen je nach Milliliter zwischen CHF 450.– und CHF 650.–. Sie erhalten vorab immer einen transparenten Kostenvoranschlag.",
      },
    },
    {
      "@type": "Question",
      name: "Ist das Aufspritzen der Lippen oder Wangen schmerzhaft?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dank moderner Techniken ist die Behandlung sehr schmerzarm. Vor der Injektion tragen wir eine hochwirksame Betäubungscreme auf. Zudem enthalten die von uns verwendeten Premium-Hyaluron-Filler bereits ein Lokalanästhetikum (Lidocain), das das Gewebe während der Injektion kontinuierlich betäubt.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange hält Hyaluronsäure im Gewebe an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Je nach Areal, Vernetzungsgrad des Gels und individueller Stoffwechselrate hält Hyaluronsäure im Lippenbereich ca. 6 bis 9 Monate, im Bereich von Jawline und Wangenknochen oft 12 bis 18 Monate. Die Substanz wird vom Körper auf natürliche Weise rückstandslos abgebaut.",
      },
    },
    {
      "@type": "Question",
      name: "Was unterscheidet MedEsthec Seefeld von reinen Kosmetikstudios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Bei MedEsthec werden Injektionen ausschliesslich durch approbierte Ärzte (Dipl. Arzt Awad Abuawad) mit fundierter Kenntnis der Gefäss- und Nervenanatomie durchgeführt. Wir verwenden ausschliesslich CE-zertifizierte Schweizer und europäische Premium-Präparate und halten stets das Enzym Hylase zur sofortigen Filler-Auflösung für maximale Patientensicherheit bereit.",
      },
    },
    {
      "@type": "Question",
      name: "Wann ist das endgültige Resultat nach der Filler-Injektion sichtbar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ein sofortiger Volumeneffekt ist direkt nach der Injektion erkennbar. Durch minimale Schwellungen oder Einstichpunkte stabilisiert sich das endgültige, weiche und perfekt integrierte Endergebnis nach ca. 10 bis 14 Tagen. Hierzu bieten wir eine kostenlose Nachkontrolle im Seefeld an.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/hyaluron-zuerich-seefeld#breadcrumb",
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
      name: "Hyaluron Zürich Seefeld",
      item: "https://www.med-esthec.ch/hyaluron-zuerich-seefeld",
    },
  ],
};

export default function HyaluronSeefeldLayout({ children }: { children: React.ReactNode }) {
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
