import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Endolifting Zürich Seefeld — Laserstraffung | MedEsthec",
  description:
    "Endolifting in Zürich Seefeld: Minimal-invasive Laser-Hautstraffung für Doppelkinn & Hals ohne OP ab CHF 1'400.– bei Dipl. Arzt Abuawad. Jetzt buchen.",
  keywords: [
    "Endolifting Zürich Seefeld",
    "Endolift Zürich",
    "Laser Hautstraffung Zürich Seefeld",
    "Doppelkinn straffen Zürich",
    "Halsstraffung ohne OP Zürich",
    "Endolift Preise Schweiz",
    "Endolifting Seefeldstrasse 187",
    "Endolifting Vorher Nachher Zürich",
    "Laser Lifting Zürich Seefeld",
    "Minimal invasive Gesichtsstraffung Seefeld",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/endolifting-zuerich-seefeld",
  },
  openGraph: {
    title: "Endolifting Zürich Seefeld — Laser Straffung ohne OP | MedEsthec",
    description:
      "Minimal-invasive subkutane Laserstraffung für Doppelkinn, Hals & Jawline bei MedEsthec an der Seefeldstrasse 187, 8008 Zürich. Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/endolifting-zuerich-seefeld",
    images: [{ url: "/endolifting.webp", width: 1200, height: 630, alt: "Endolifting Laserstraffung Zürich Seefeld — MedEsthec" }],
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Endolifting Zürich Seefeld — Laser Straffung ohne OP | MedEsthec",
    description: "Endolifting im Zürcher Seefeld: Doppelkinn & Hals straffen ohne OP. Ab CHF 1'400.–. Seefeldstrasse 187.",
    images: ["/endolifting.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/endolifting-zuerich-seefeld#procedure",
  name: "Endolifting Laser Hautstraffung Zürich Seefeld",
  alternateName: ["Endolift Seefeld", "Laser Lifting ohne OP Zürich", "Subkutanes Laserlifting Seefeld"],
  description:
    "Minimal-invasive Laserstraffung des Unterhautbindegewebes an der Seefeldstrasse 187 im Zürcher Seefeld (Kreis 8). Gezielte Straffung von Doppelkinn, Halserschlaffung und Jawline mittels haarfeiner Mikro-Laserfaser ohne chirurgische Schnitte.",
  url: "https://www.med-esthec.ch/endolifting-zuerich-seefeld",
  image: "https://www.med-esthec.ch/endolifting.webp",
  procedureType: "https://schema.org/MinimallyInvasiveProcedure",
  bodyLocation: ["Doppelkinn", "Jawline", "Hals", "Untere Gesichtshälfte", "Wangen"],
  howPerformed: "Einführung einer haarfeinen Diodenlaser-Mikrofaser (200–300 Mikrometer) in das subkutane Gewebe unter Lokalanästhesie. Simultane Fettgewebseinschmelzung und thermische Kollagen-Neogenese.",
  followup: "Persönliche Wund- und Verlaufskontrolle nach 2 Wochen und nach 3 Monaten.",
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
    { "@type": "Offer", name: "Endolifting Doppelkinn Straffung", price: "1400", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Endolifting Jawline & Kinnlinie", price: "1800", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Endolifting Full Neck & Untere Gesichtshälfte", price: "2200", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.med-esthec.ch/endolifting-zuerich-seefeld#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Was ist Endolifting und wie funktioniert das Verfahren?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Endolifting (auch bekannt als Endolift) ist eine innovative, minimal-invasive Laserbehandlung zur Hautstraffung und Konturierung. Dabei wird eine haarfeine, sterile Laser-Mikroglasfaser (200 bis 300 µm dünn) direkt unter die Haut in das subkutane Bindegewebe eingeführt. Die Laserenergie schmilzt gezielt kleinste Fettpolster ein (z.B. am Doppelkinn) und stimuliert durch Tiefenwärme die sofortige Retraktion des Bindegewebes sowie die monatelange Neubildung von Kollagen.",
      },
    },
    {
      "@type": "Question",
      name: "Welche Areale können mit Endolifting im Seefeld behandelt werden?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hauptindikationen sind das Doppelkinn, eine erschlaffte Halspartie («Truthahnhals»), eine unscharfe Jawline sowie hängende Wangenbäckchen (Sagging). Das Verfahren kann auch an anderen Körperzonen mit beginnender Gewebeerschlaffung angewendet werden.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet Endolifting in Zürich Seefeld bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für Endolifting beginnen ab CHF 1'400.– für ein isoliertes Areal wie das Doppelkinn. Kombinationsbehandlungen (Doppelkinn + Jawline + Hals) liegen je nach Befund zwischen CHF 1'800.– und CHF 2'400.–. Die Voruntersuchung, lokale Betäubung und alle Kontrolltermine sind im Preis inbegriffen.",
      },
    },
    {
      "@type": "Question",
      name: "Hinterlässt Endolifting Narben und wie lange ist die Ausfallzeit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Endolifting hinterlässt keinerlei Narben und erfordert keine Schnitte. Die Mikro-Glasfaser wird durch winzige Einstiche eingebracht, die nach wenigen Tagen unsichtbar verheilen. Die Ausfallzeit ist minimal: Die meisten Patientinnen und Patienten sind nach 1 bis 3 Tagen wieder voll gesellschaftsfähig. Leichte Schwellungen und ein dezentes Spannungsgefühl klingen rasch ab.",
      },
    },
    {
      "@type": "Question",
      name: "Wann sind die Ergebnisse von Endolifting sichtbar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ein erster Straffungseffekt ist bereits unmittelbar nach dem Eingriff spürbar. Das volle Endergebnis entfaltet sich schrittweise über einen Zeitraum von 3 bis 6 Monaten, da die biologische Kollagenneogenese und Elastinneubildung nachhaltig aktiviert werden. Das Resultat hält in der Regel 2 bis 3 Jahre an.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/endolifting-zuerich-seefeld#breadcrumb",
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
      name: "Endolifting Zürich Seefeld",
      item: "https://www.med-esthec.ch/endolifting-zuerich-seefeld",
    },
  ],
};

export default function EndoliftingSeefeldLayout({ children }: { children: React.ReactNode }) {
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
