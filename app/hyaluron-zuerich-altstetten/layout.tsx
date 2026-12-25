import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyaluron Zürich Altstetten — Lippen und Filler | MedEsthec",
  description:
    "Hyaluron & Lippen unterspritzen in Zürich Altstetten (Badenerstrasse 621): Natürlicher Volumenaufbau bei Dipl. Arzt Abuawad. Jetzt Termin buchen.",
  keywords: [
    "Hyaluron Zürich Altstetten",
    "Lippen aufspritzen Altstetten",
    "Filler Altstetten",
    "Hyaluronsäure 8048 Zürich",
    "Jawline Altstetten",
    "Wangenaufbau Altstetten",
    "Hyaluron Badenerstrasse 621",
    "Ästhetische Medizin Altstetten",
    "Filler Praxis Zürich West",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/hyaluron-zuerich-altstetten",
  },
  openGraph: {
    title: "Hyaluron Zürich Altstetten — Lippen & Filler | MedEsthec",
    description:
      "Hyaluron & Lippen unterspritzen in Zürich Altstetten (Badenerstrasse 621): Natürlicher Volumenaufbau bei Dipl. Arzt Abuawad. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/hyaluron-zuerich-altstetten",
    images: [{ url: "/hyaluron.jpg", width: 1200, height: 630, alt: "Hyaluron Behandlung Zürich Altstetten — MedEsthec" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/hyaluron-zuerich-altstetten#procedure",
  name: "Hyaluron & Lippen unterspritzen Zürich Altstetten",
  alternateName: ["Lippen aufspritzen Altstetten", "Hyaluronsäure Filler Zürich 8048", "Wangenaufbau Altstetten"],
  description: "Ärztliche Unterspritzung mit hochwertiger Hyaluronsäure für Lippenvolumen, Wangenkontur und Jawline in Zürich Altstetten (Badenerstrasse 621).",
  url: "https://www.med-esthec.ch/hyaluron-zuerich-altstetten",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Lippen", "Wangen", "Jawline", "Nasolabialfalten"],
  provider: {
    "@type": "MedicalClinic",
    "@id": "https://www.med-esthec.ch/#clinic-altstetten",
    name: "MedEsthec Zürich Altstetten",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badenerstrasse 621",
      addressLocality: "Zürich",
      postalCode: "8048",
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    telephone: "+41442440990",
  },
  offers: [
    { "@type": "Offer", name: "Lippenunterspritzung Hyaluron", price: "450", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Wangenaufbau Hyaluron", price: "750", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Jawline-Konturierung", price: "800", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wo in Zürich Altstetten wird die Hyaluron-Behandlung durchgeführt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Behandlung findet in unserer Praxis an der Badenerstrasse 621 in 8048 Zürich Altstetten statt. Der Standort liegt direkt an der Tramlinie 2 (Haltestelle Farbhof oder Lindenplatz) und ist in wenigen Minuten vom Bahnhof Altstetten erreichbar.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet Lippen aufspritzen in Zürich Altstetten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Eine Lippenunterspritzung mit 1,0 ml hochwertigem Hyaluronsäure-Filler kostet bei MedEsthec ab CHF 450.–. Wangenaufbau beginnt ab CHF 750.– und Jawline-Konturierung ab CHF 800.–.",
      },
    },
    {
      "@type": "Question",
      name: "Wer führt die Filler-Behandlung in Altstetten durch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Alle Injektionen werden persönlich von Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH) durchgeführt. Sie profitieren von fundierter Schweizer Fachkompetenz und präziser anatomischer Kenntnis.",
      },
    },
    {
      "@type": "Question",
      name: "Wie lange hält der Hyaluron-Effekt an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An den Lippen hält das Ergebnis in der Regel 6 bis 9 Monate, im Bereich der Wangen und Jawline zwischen 12 und 18 Monaten, da der Körper die Hyaluronsäure allmählich auf natürliche Weise abbaut.",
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
