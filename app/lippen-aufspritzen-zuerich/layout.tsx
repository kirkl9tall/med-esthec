import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lippen aufspritzen Zürich — Natürlich schön | MedEsthec",
  description:
    "Lippen aufspritzen in Zürich Seefeld: Sanfte Lippenvergrösserung & Konturierung mit Premium-Hyaluron ab CHF 450.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "Lippen aufspritzen Zürich",
    "Lippenunterspritzung Zürich",
    "Lippen aufspritzen Seefeld",
    "Russian Lips Zürich",
    "Natürliche Lippen aufspritzen Zürich",
    "Lippen aufspritzen Kosten Zürich",
    "Lippenvolumen Zürich",
    "Lippen aufspritzen Arzt Zürich",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/lippen-aufspritzen-zuerich",
  },
  openGraph: {
    title: "Lippen aufspritzen Zürich — Natürlich & Schön | MedEsthec",
    description:
      "Sanfte Lippenunterspritzung mit Premium-Hyaluron ab CHF 450.– in Zürich Seefeld. Dipl. Arzt Awad Abuawad. Jetzt online buchen.",
    url: "https://www.med-esthec.ch/lippen-aufspritzen-zuerich",
    images: [{ url: "/hyaluron.jpg", width: 1200, height: 630, alt: "Lippen aufspritzen Zürich — MedEsthec" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/lippen-aufspritzen-zuerich#procedure",
  name: "Lippen aufspritzen Zürich",
  alternateName: ["Lippenunterspritzung Zürich", "Lippenvergrösserung mit Hyaluronsäure"],
  description: "Ärztliche Lippenunterspritzung mit hochwertigen Hyaluronsäure-Fillern in Zürich Seefeld für natürliche Fülle, Symmetrie und Lippenkontur.",
  url: "https://www.med-esthec.ch/lippen-aufspritzen-zuerich",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: "Lippen",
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
    { "@type": "Offer", name: "Lippen aufspritzen (1,0 ml)", price: "450", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie viel kostet Lippen aufspritzen in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Lippenunterspritzung mit 1,0 ml hochwertigem Hyaluron kostet bei MedEsthec in Zürich Seefeld ab CHF 450.–. Inklusive ärztlicher Beratung, Betäubung und 14-Tage-Kontrolle.",
      },
    },
    {
      "@type": "Question",
      name: "Werden meine Lippen nach der Behandlung künstlich oder wie «Schlauchbootlippen» aussehen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Dipl. Arzt Awad Abuawad verfolgt eine strikt natürliche Behandlungsphilosophie. Die Lippen werden anatomisch exakt dosiert, sodass Form, Schwung und Lippenrot perfekt zu Ihren Gesichtszügen passen.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange halten Hyaluron-Lippen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Haltbarkeit liegt in der Regel zwischen 6 und 9 Monaten. Da Hyaluronsäure ein körpereigener Stoff ist, wird sie langsam und gleichmässig verstoffwechselt.",
      },
    },
    {
      "@type": "Question",
      name: "Ist das Aufspritzen der Lippen schmerzhaft?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dank einer hochdosierten Betäubungscreme vor der Injektion und integriertem Lidocain im Filler ist die Behandlung sehr schmerzarm und gut verträglich.",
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
