import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lipolyse Zürich — Fett-weg-Spritze ohne OP | MedEsthec",
  description:
    "Fett-weg-Spritze (Lipolyse) in Zürich Seefeld: Dauerhafte Fettreduktion an Doppelkinn & Bauch ab CHF 300.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "Lipolyse Zürich",
    "Fett-weg-Spritze Zürich",
    "Fettwegspritze Zürich",
    "Doppelkinn entfernen Zürich",
    "Injektionslipolyse Zürich",
    "Lipolyse Seefeld Zürich",
    "Fett weg Spritze Kosten Zürich",
    "Fettreduktion ohne OP Zürich",
    "MedEsthec Lipolyse",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/lipolyse-zuerich",
  },
  openGraph: {
    title: "Lipolyse Zürich — Fett-weg-Spritze ohne OP | MedEsthec",
    description:
      "Gezielte Fettreduktion an Doppelkinn, Bauch & Hüften ohne OP. MedEsthec an der Seefeldstrasse 187, 8008 Zürich. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/lipolyse-zuerich",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Lipolyse Fett-weg-Spritze Zürich — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lipolyse Zürich — MedEsthec",
    description: "Fett-weg-Spritze in Zürich Seefeld ab CHF 300.– bei Dipl. Arzt Awad Abuawad.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/lipolyse-zuerich#procedure",
  name: "Injektionslipolyse (Fett-weg-Spritze) Zürich",
  alternateName: ["Fettwegspritze Zürich", "Lipolyse Seefeld", "Fettreduktion ohne OP"],
  description:
    "Gezielte Injektionslipolyse zur dauerhaften Zersetzung lokaler Fettdepots an Doppelkinn, Hängebäckchen, Bauch und Hüften an der Seefeldstrasse 187 im Zürcher Seefeld.",
  url: "https://www.med-esthec.ch/lipolyse-zuerich",
  image: "https://www.med-esthec.ch/og-image.jpg",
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
    { "@type": "Offer", name: "Lipolyse Einzelsitzung kleines Areal (z.B. Doppelkinn)", price: "300", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Lipolyse mittleres Areal (z.B. Bauch oder Hüften)", price: "450", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie funktioniert die Fett-weg-Spritze (Lipolyse)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Über feine Nadeln wird Phosphatidylcholin (aus Sojalecithin) direkt in das Fettgewebe injiziert. Der Wirkstoff bringt die Zellwände der Fettzellen zum Platzen. Das freigesetzte Fett wird über das Lymphsystem zur Leber transportiert und dort dauerhaft abgebaut.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet die Lipolyse in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten beginnen ab CHF 300.– pro Sitzung für kleine Zonen wie das Doppelkinn. Grössere Körperzonen (z.B. Bauch oder Flanken) liegen bei ab CHF 450.– pro Sitzung.",
      },
    },
    {
      "@type": "Question",
      name: "Sind die Ergebnisse der Fett-weg-Spritze dauerhaft?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja. Einmal aufgelöste Fettzellen bilden sich im Erwachsenenalter nicht mehr nach. Bei gleichbleibendem Körpergewicht ist das Behandlungsergebnis dauerhaft stabil.",
      },
    },
    {
      "@type": "Question",
      name: "Wie viele Behandlungen sind nötig?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In der Regel genügen 2 bis 4 Behandlungen im Abstand von 4 bis 6 Wochen, um das gewünschte Fettabbau-Ergebnis zu erreichen.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es Ausfallzeiten nach der Injektion?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es gibt keine nennenswerte Ausfallzeit. Eine leichte Rötung, Schwellung oder ein muskelkaterähnliches Gefühl für 2 bis 3 Tage ist normal und Zeichen des aktiven Fettabbaus.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.med-esthec.ch" },
    { "@type": "ListItem", position: 2, name: "Lipolyse Zürich", item: "https://www.med-esthec.ch/lipolyse-zuerich" },
  ],
};

export default function LipolyseZuerichLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
