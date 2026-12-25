import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Endolifting Zürich — Laserstraffung ohne OP | MedEsthec",
  description: "Endolifting in Zürich Seefeld: Sanfte Laser-Hautstraffung ohne OP für Doppelkinn, Jawline & Hals ab CHF 1'400.– bei Dipl. Arzt Awad Abuawad.",
  keywords: [
    "Endolifting Zürich", "Endolift Zürich", "Endo Lifting Zürich", "Endolifting Laser Zürich",
    "Endolift Preise Schweiz", "Endolifting Preise Zürich", "Endolifting Vorher Nachher",
    "Hautstraffung Zürich ohne OP", "Laser Lifting Zürich", "Laser Lift Zürich",
    "Doppelkinn entfernen Zürich", "Hautstraffung ohne Narben", "Endolift Seefeld",
    "Halsstraffung ohne OP", "Jawline Straffung Zürich", "MedEsthec Endolifting",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/endolifting",
  },
  openGraph: {
    title: "Endolifting Zürich — Laser Hautstraffung ohne OP | MedEsthec",
    description: "Endolifting in Zürich: Minimal-invasive Laser-Hautstraffung. Doppelkinn, Hals & Jawline ab CHF 1'400.–. Dipl. Arzt Awad Abuawad. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/behandlungen/endolifting",
    images: [{ url: "/endolifting.webp", width: 1200, height: 630, alt: "Endolifting Zürich — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Endolifting Zürich — Laser Hautstraffung ohne OP | MedEsthec",
    description: "Laser-Hautstraffung & Fettreduktion ohne OP in Zürich Seefeld. Ab CHF 1'400.– bei Dipl. Arzt Awad Abuawad.",
    images: ["/endolifting.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/behandlungen/endolifting#procedure",
  name: "Endolifting Zürich (Laser-Hautstraffung ohne OP)",
  alternateName: ["Endolift Zürich", "Endo Lifting", "Endolaser Straffung", "Laser Lipolyse Gesicht"],
  description: "Minimal-invasives subdermales Laserverfahren zur sofortigen und nachhaltigen Hautstraffung sowie gezielten Fettreduktion ohne Schnitte und ohne Narben. Speziell für Doppelkinn, Jawline, Hals und Wangen.",
  url: "https://www.med-esthec.ch/behandlungen/endolifting",
  image: "https://www.med-esthec.ch/endolifting.webp",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Doppelkinn", "Hals", "Jawline", "Wangen", "Tränensäcke"],
  howPerformed: "Einführen einer hauchdünnen mikrooptischen Laserfaser (200–300 Mikrometer) unter die Haut unter örtlicher Betäubung; gezielte Abgabe von Laserenergie zur Kollagenneogenese und Fettzellauflösung.",
  followup: "Kontrolluntersuchung nach 4 bis 8 Wochen zur Dokumentation des Straffungserfolgs.",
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
    { "@type": "Offer", name: "Endolifting kleines Areal (z.B. Tränensäcke)", price: "1400", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Endolifting Doppelkinn & Unterkiefer", price: "1500", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Endolifting Wangen, Kinn & Hals", price: "1900", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Endolifting Full Face", price: "2200", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was ist Endolifting und wie funktioniert das Verfahren?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Endolifting (auch als Endolift bekannt) ist eine innovative, minimal-invasive Laserbehandlung zur internen Gewebestraffung. Eine mikroskopisch dünne Laserfaser (so dünn wie ein Haar) wird schmerzfrei unter die Haut eingeführt. Die Laserenergie schmilzt selektiv überschüssiges Fettgewebe und stimuliert die körpereigene Kollagen- und Elastinbildung nachhaltig von innen.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet Endolifting in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für Endolifting bei MedEsthec beginnen ab CHF 1'400.– für kleinere Zonen (z.B. Tränensäcke). Eine gezielte Doppelkinn- und Unterkieferstraffung kostet ca. CHF 1'500.–, eine Kombination aus Wangen, Kinn und Hals CHF 1'900.– und ein Full Face Endolifting CHF 2'200.–.",
      },
    },
    {
      "@type": "Question",
      name: "Ist die Behandlung schmerzhaft und welche Anästhesie wird angewendet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Behandlung erfolgt vollkommen ambulant unter schonender lokaler Betäubung (Tumeszenzanästhesie). Sie verspüren lediglich ein leichtes Wärme- oder Druckgefühl, aber keine Schmerzen. Eine Vollnarkose ist nicht erforderlich.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es sichtbare Narben oder Ausfallzeiten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Da die haardünne Laserfaser ohne Skalpellschnitte direkt durch minimale Einstichstellen eingebracht wird, entstehen keine sichtbaren Narben. Leichte Schwellungen oder Blutergüsse klingen meist innerhalb von 2 bis 5 Tagen ab. Die meisten Patienten sind nach 1 bis 2 Tagen wieder voll gesellschaftsfähig.",
      },
    },
    {
      "@type": "Question",
      name: "Wann sind die Ergebnisse sichtbar und wie lange halten sie an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ein erster Straffungseffekt ist oft sofort nach dem Eingriff sichtbar. Das eigentliche Endergebnis entfaltet sich über 3 bis 6 Monate, während der Körper intensiv neues Kollagen bildet. Die Ergebnisse sind langanhaltend und bleiben in der Regel 2 bis 3 Jahre oder länger stabil.",
      },
    },
    {
      "@type": "Question",
      name: "Für wen ist Endolifting besonders geeignet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Endolifting eignet sich ideal für Patientinnen und Patienten mit beginnender bis fortgeschrittener Gewebeerschlaffung an Kinn, Hals («Truthahnhals»), Jawline, Hängebäckchen oder Tränensäcken, die eine effektive Straffung ohne chirurgisches Facelift wünschen.",
      },
    },
  ],
};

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
