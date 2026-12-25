import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mesotherapie Zürich — Frische und Anti-Aging | MedEsthec",
  description:
    "Mesotherapie in Zürich Seefeld: Sanfte Mikroinjektionen mit Hyaluron & Vitaminen für strahlenden Teint & volles Haar ab CHF 300.– bei Dipl. Arzt Abuawad.",
  keywords: [
    "Mesotherapie Zürich",
    "Mesotherapie Zürich Seefeld",
    "Mesolift Zürich",
    "Meso Glow Zürich",
    "Mesotherapie Haarausfall Zürich",
    "MesoHair Zürich",
    "Mesotherapie Kosten Zürich",
    "Hautverjüngung Zürich",
    "MedEsthec Mesotherapie",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/mesotherapie-zuerich",
  },
  openGraph: {
    title: "Mesotherapie Zürich — Frische & Hautverjüngung | MedEsthec",
    description:
      "Ärztliche Mesotherapie in Zürich Seefeld: Tiefenhydratation & Vitamincocktails für Teint & Haarwachstum ab CHF 300.–. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/mesotherapie-zuerich",
    images: [{ url: "/mesotherapie.jpeg", width: 1200, height: 630, alt: "Mesotherapie Zürich — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mesotherapie Zürich — MedEsthec",
    description: "Mesotherapie in Zürich Seefeld bei Dipl. Arzt Awad Abuawad. Strahlender Glow ab CHF 300.–.",
    images: ["/mesotherapie.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/mesotherapie-zuerich#procedure",
  name: "Mesotherapie Zürich",
  alternateName: ["Mesolift Zürich", "MesoHair Zürich", "Meso Glow Behandlung"],
  description:
    "Gezielte Mikroinjektionen von unvernetzter Hyaluronsäure, Vitaminen und Peptiden in die mittlere Hautschicht (Mesoderm) an der Seefeldstrasse 187, 8008 Zürich Seefeld.",
  url: "https://www.med-esthec.ch/mesotherapie-zuerich",
  image: "https://www.med-esthec.ch/mesotherapie.jpeg",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Gesicht", "Kopfhaut", "Hals", "Dekolleté"],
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
    { "@type": "Offer", name: "Mesotherapie Einzelsitzung", price: "300", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Mesotherapie 3er-Vorteilskur", price: "800", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was bewirkt Mesotherapie in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Mesotherapie versorgt die Haut in der Tiefe mit unvernetzter Hyaluronsäure, Vitaminen und Antioxidantien. Sie glättet Knitterfältchen, verfeinert die Poren und verleiht einen gesunden Glow ohne lange Ausfallzeit.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet die Mesotherapie in Zürich?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Einzelsitzung bei MedEsthec an der Seefeldstrasse 187 kostet CHF 300.–. Eine empfohlene 3er-Kur bieten wir für CHF 800.– an.",
      },
    },
    {
      "@type": "Question",
      name: "Hilft Mesotherapie auch gegen Haarausfall?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja. Bei der Kopfhaut-Mesotherapie (MesoHair) werden durchblutungsfördernde Wirkstoffe und Biotin direkt an die Haarwurzeln injiziert, was die Follikel stärkt und diffusen Haarausfall verlangsamt.",
      },
    },
    {
      "@type": "Question",
      name: "Wie viele Sitzungen sind für optimale Resultate nötig?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wir empfehlen eine Initialkur von 3 bis 4 Behandlungen im Abstand von ca. 2 bis 3 Wochen. Anschliessend genügt eine gelegentliche Auffrischung alle 4 bis 6 Monate.",
      },
    },
    {
      "@type": "Question",
      name: "Wie erreiche ich die Praxis in Zürich Seefeld?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Praxis liegt an der Seefeldstrasse 187 in 8008 Zürich, unweit der Haltestellen Fröhlichstrasse / Wildbach (Tram 2 und 4) sowie dem Bahnhof Tiefenbrunnen.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.med-esthec.ch" },
    { "@type": "ListItem", position: 2, name: "Mesotherapie Zürich", item: "https://www.med-esthec.ch/mesotherapie-zuerich" },
  ],
};

export default function MesotherapieZuerichLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
