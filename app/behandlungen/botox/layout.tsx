import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Botox Zürich — Ärztliche Faltenbehandlung | MedEsthec",
  description: "Botox Behandlung in Zürich Seefeld: Natürliche Faltenglättung mit Botulinumtoxin durch Dipl. Arzt Abuawad. Zornesfalte, Stirn & Masseter ab CHF 250.–.",
  keywords: [
    "Botox Zürich", "Botox Behandlung Zürich", "Faltenbehandlung Zürich", "Zürich Botox",
    "Botox Seefeld", "Botox Zürich Seefeld", "Botox günstig Zürich", "Botox Zürich Preise",
    "Botulinumtoxin Zürich", "Faltenunterspritzung Zürich", "Falten Zürich",
    "Masseter Botox Zürich", "Stirnfalten Behandlung Zürich", "Zornesfalte Zürich",
    "Krähenfüsse Zürich", "Botox Hyperhidrose", "Botox Preise Schweiz",
    "Baby Botox Zürich", "Dr Abuawad Botox", "Faltenbehandlung ohne OP Zürich", "Botox Behandlung Seefeld",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/botox",
  },
  openGraph: {
    title: "Botox Zürich — Faltenbehandlung bei MedEsthec Seefeld",
    description: "Botox Behandlung in Zürich Seefeld: natürliche Faltenglättung ab CHF 250.–. Zornesfalte, Stirn, Krähenfüsse & Masseter. Dipl. Arzt Awad Abuawad. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/behandlungen/botox",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Botox Behandlung Zürich — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Botox Zürich — Faltenbehandlung bei MedEsthec Seefeld",
    description: "Ärztliche Botox Behandlung in Zürich Seefeld: Zornesfalte, Stirn & Masseter ab CHF 250.–. Dipl. Arzt Awad Abuawad.",
    images: ["/botox.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": "https://www.med-esthec.ch/behandlungen/botox#procedure",
  name: "Botox (Botulinumtoxin) Behandlung Zürich",
  alternateName: ["Botoxbehandlung Zürich", "Faltenbehandlung Botox", "Botulinumtoxin Zürich", "Baby Botox Zürich"],
  description: "Präzise Botulinumtoxin-Injektionen (Botox) zur Entspannung mimischer Gesichtsmuskeln — Zornesfalte, Stirnfalten, Krähenfüsse, Masseter und Hyperhidrose. Natürliche Ergebnisse ohne starren Gesichtsausdruck durch Dipl. Arzt Awad Abuawad.",
  url: "https://www.med-esthec.ch/behandlungen/botox",
  image: "https://www.med-esthec.ch/botox.jpeg",
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Stirn", "Zornesfalte", "Krähenfüsse", "Masseter", "Achseln", "Hals"],
  howPerformed: "Gezielte Mikro-Injektionen von hochreinem Botulinumtoxin Typ A in die mimischen Zielmuskeln mit feinsten Spezialkanülen.",
  preparation: "Keine blutverdünnenden Medikamente (z.B. Aspirin) 3 Tage vor der Behandlung einnehmen. Keine Betäubung zwingend nötig.",
  followup: "Kostenlose Kontrollkonsultation nach 14 Tagen zur Überprüfung und Feinabstimmung.",
  status: "EventScheduled",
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
    { "@type": "Offer", name: "Botox 1 Zone (z.B. Zornesfalte)", price: "250", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 2 Zonen (z.B. Zornesfalte + Stirn)", price: "450", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox 3 Zonen (Full Face)", price: "550", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Masseter Botox Zürich (Zähneknirschen & Slimming)", price: "500", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Botox Hyperhidrose Achseln", price: "700", priceCurrency: "CHF" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie viel kostet eine Botox-Behandlung in Zürich bei MedEsthec?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Kosten für Botox bei MedEsthec in Zürich Seefeld beginnen ab CHF 250.– für 1 Zone (z.B. Zornesfalte oder Krähenfüsse). 2 Zonen (z.B. Stirn und Zornesfalte) kosten CHF 450.–, 3 Zonen (Full Face: Stirn, Zornesfalte, Krähenfüsse) CHF 550.–. Eine Masseter-Behandlung gegen Zähneknirschen und zur Gesichtsverschlankung kostet CHF 500.–, eine Hyperhidrose-Behandlung beider Achseln CHF 700.–.",
      },
    },
    {
      "@type": "Question",
      name: "Welche Zonen können mit Botox behandelt werden?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Häufig behandelte Zonen sind die Glabellafalte (Zornesfalte), Stirnfalten (Denkerfalten), periorbitale Falten (Krähenfüsse), Bunny Lines auf der Nase, Gummy Smile (Zahnfleischlächeln), hängende Mundwinkel, Erdbeerkinn sowie der Masseter-Muskel (Bruxismus/Gesichtsverschmälerung) und das Platysma am Hals.",
      },
    },
    {
      "@type": "Question",
      name: "Wann setzt die Wirkung ein und wie lange hält der Effekt an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Erste muskelentspannende Effekte zeigen sich nach 2 bis 4 Tagen. Das maximale, glatte Endergebnis ist nach 10 bis 14 Tagen erreicht. Die Wirkung hält in der Regel 4 bis 6 Monate an. Bei regelmässiger Wiederholung verlängern sich die Intervalle häufig, da die Muskulatur entspannt bleibt.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es nach der Injektion Ausfallzeiten und was muss ich in den ersten Tagen beachten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es gibt praktisch keine Ausfallzeit («Lunchtime Treatment»). Sie bleiben unmittelbar gesellschaftsfähig. In den ersten 4 Stunden sollten Sie den Kopf aufrecht halten und die Einstichstellen nicht reiben. Für 24 bis 48 Stunden sollte auf intensiven Sport, Sauna, Solarium, heisse Bäder und Alkohol verzichtet werden.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es Kontraindikationen für Botulinumtoxin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Botox darf nicht angewendet werden bei bestehender Schwangerschaft oder in der Stillzeit, bei bekannten neuromuskulären Erkrankungen (z.B. Myasthenia gravis), bei akuten Infektionen oder Entzündungen an den Injektionsstellen sowie bei bekannter Überempfindlichkeit gegen den Wirkstoff.",
      },
    },
    {
      "@type": "Question",
      name: "Besteht bei MedEsthec das Risiko eines starren «Frozen Look»?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nein. Praxisleiter Dipl. Arzt Awad Abuawad wendet eine feindosierte Mikro-Injektionstechnik («Baby-Botox») an. Ziel ist eine spürbare Entspannung mimischer Falten bei vollständiger Bewahrung Ihrer natürlichen Lebendigkeit und Mimik.",
      },
    },
    {
      "@type": "Question",
      name: "Hilft Botox auch gegen Zähneknirschen (Bruxismus) und übermässiges Schwitzen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja. Bei nächtlichem Zähneknirschen und Kieferschmerzen entspannt eine Injektion in den Masseter-Muskel den Kiefer nachhaltig und verschmälert die untere Gesichtskontur. Bei axillärer Hyperhidrose blockiert Botox zuverlässig die Schweissdrüsen für 6 bis 12 Monate.",
      },
    },
    {
      "@type": "Question",
      name: "Wo befindet sich die Praxis und wie vereinbare ich einen Termin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MedEsthec befindet sich an der Seefeldstrasse 187 in 8008 Zürich (Kreis 8), erreichbar mit Tram 2 und 4 (Haltestelle Fröhlichstrasse oder Wildbach) oder S-Bahn Tiefenbrunnen. Termine können direkt online über arzt-direkt oder telefonisch unter 044 244 09 90 gebucht werden.",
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
