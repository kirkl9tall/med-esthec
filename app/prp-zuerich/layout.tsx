import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PRP Behandlung Zürich — Vampir-Lifting | MedEsthec",
  description:
    "PRP Behandlung in Zürich Seefeld: 100% biologische Eigenbluttherapie gegen Haarausfall & Vampir-Lifting ab CHF 350.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "PRP Zürich",
    "PRP Behandlung Zürich",
    "Vampir Lifting Zürich",
    "PRP Haarausfall Zürich",
    "Eigenbluttherapie Zürich",
    "PRP Seefeld Zürich",
    "Platelet Rich Plasma Zürich",
    "PRP Preise Zürich",
    "MedEsthec PRP",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/prp-zuerich",
  },
  openGraph: {
    title: "PRP Behandlung Zürich — Eigenbluttherapie & Vampir Lift | MedEsthec",
    description:
      "Natürliche Eigenbluttherapie für Haut & Haare bei MedEsthec an der Seefeldstrasse 187, 8008 Zürich. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/prp-zuerich",
    images: [{ url: "/prp-before-after.webp", width: 1200, height: 630, alt: "PRP Behandlung Zürich — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PRP Behandlung Zürich — MedEsthec",
    description: "PRP Eigenbluttherapie & Vampir-Lifting in Zürich Seefeld ab CHF 350.– bei Dipl. Arzt Awad Abuawad.",
    images: ["/prp-before-after.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/prp-zuerich#procedure",
  name: "PRP Behandlung Zürich (Eigenbluttherapie)",
  alternateName: ["PRP Therapie Zürich", "Vampir Lifting Zürich", "Platelet Rich Plasma Seefeld"],
  description:
    "Biologische Eigenbluttherapie mit hochkonzentriertem Thrombozytenplasma zur wirksamen Stimulation von Haarwachstum bei Haarausfall und natürlicher Hautregeneration im Zürcher Seefeld.",
  url: "https://www.med-esthec.ch/prp-zuerich",
  image: "https://www.med-esthec.ch/prp-before-after.webp",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Kopfhaut", "Gesicht", "Hals", "Dekolleté"],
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
    { "@type": "Offer", name: "PRP Einzelsitzung Haare oder Gesicht", price: "350", priceCurrency: "CHF" },
    { "@type": "Offer", name: "PRP 3er-Aufbaukur", price: "900", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie wirkt die PRP-Behandlung bei Haarausfall und zur Hautverjüngung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Durch das Zentrifugieren Ihres Blutes gewinnen wir hochkonzentriertes Plasma, das reich an Wachstumsfaktoren ist. An der Kopfhaut regt dies die Durchblutung und Zellteilung der Haarfollikel an; im Gesicht stimuliert es die Kollagenneubildung für straffe, frische Haut.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet PRP in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Einzelsitzung für Haare oder Gesicht (Vampir-Lifting) kostet CHF 350.–. Die empfohlene 3er-Aufbaukur bieten wir für CHF 900.– an.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es bei PRP Allergierisiken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Da ausschliesslich körpereigenes Blutplasma ohne körperfremde Zusätze verwendet wird, sind Unverträglichkeiten oder allergische Reaktionen ausgeschlossen.",
      },
    },
    {
      "@type": "Question",
      name: "Wann sind die ersten Ergebnisse sichtbar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Beim Vampir-Lifting tritt der Frischeeffekt nach 2 bis 3 Wochen ein. Bei Haarausfall stoppt der übermässige Verlust meist nach der 2. Sitzung; sichtbarer Neuwuchs zeigt sich typischerweise nach 3 bis 6 Monaten.",
      },
    },
    {
      "@type": "Question",
      name: "Wie vereinbare ich einen Termin in Zürich Seefeld?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sie können Ihren Termin bequem online über unser Buchungssystem buchen oder telefonisch unter 044 244 09 90 anfragen.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.med-esthec.ch" },
    { "@type": "ListItem", position: 2, name: "PRP Behandlung Zürich", item: "https://www.med-esthec.ch/prp-zuerich" },
  ],
};

export default function PRPZuerichLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
