import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DR. FIDEM DRIPs Zürich — Vitamininfusionen | MedEsthec",
  description: "DR. FIDEM DRIPs in Zürich Seefeld: Hochdosierte Vitamin- und Nährstoffinfusionen für Vitalität, Immunstärkung und strahlenden Teint. Jetzt beraten lassen.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/ivdrip",
  },
  openGraph: {
    title: "DR. FIDEM DRIPs Zürich — Vitamininfusionen | MedEsthec",
    description: "DR. FIDEM DRIPs in Zürich Seefeld: Hochdosierte Vitamin- und Nährstoffinfusionen für Vitalität, Immunstärkung und strahlenden Teint. Jetzt beraten lassen.",
    url: "https://www.med-esthec.ch/behandlungen/ivdrip",
    images: [{ url: "/ivdrip.webp", width: 1200, height: 630, alt: "DR. FIDEM DRIPs — Vitamininfusionen in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DR. FIDEM DRIPs Zürich — Vitamininfusionen | MedEsthec",
    description: "DR. FIDEM DRIPs in Zürich Seefeld: Hochdosierte Vitamin- und Nährstoffinfusionen für Vitalität, Immunstärkung und strahlenden Teint. Jetzt beraten lassen.",
    images: ["/ivdrip.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/ivdrip#procedure", "name": "DR. FIDEM DRIPs — Vitamininfusionen in Zürich Seefeld", "description": "DR. FIDEM DRIPs in Zürich Seefeld: Hochdosierte Vitamin- und Nährstoffinfusionen für Vitalität, Immunstärkung und strahlenden Teint. Jetzt beraten lassen.", "url": "https://www.med-esthec.ch/behandlungen/ivdrip", "image": "https://www.med-esthec.ch/ivdrip.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Immune Boost & Recovery", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Beauty Glow & Anti-Aging", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "NAD+ Longevity & Vitality", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Detox & Liver Cleanse", "price": "250", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine Vitamininfusion bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Einzelinfusionen beginnen ab CHF 250.–. Der hochpotente NAD+ Longevity Drip liegt bei CHF 450.–. Für eine nachhaltige Stärkung bieten wir attraktive 5er-Pakete ab CHF 1'100.– an."}}, {"@type": "Question", "name": "Wie lange dauert eine Infusionssitzung?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Infusion dauert in der Regel zwischen 30 und 45 Minuten, je nach gewählter Zusammensetzung und Flüssigkeitsmenge."}}, {"@type": "Question", "name": "Wie schnell spüre ich die Wirkung?", "acceptedAnswer": {"@type": "Answer", "text": "Viele Patientinnen und Patienten berichten von einem sofortigen Gefühl der Frische und Wachheit noch während oder unmittelbar nach der Infusion. Der volle Effekt auf Hautbild und Immunsystem entfaltet sich in den Folgetagen."}}, {"@type": "Question", "name": "Wie oft sollte man eine Infusion durchführen?", "acceptedAnswer": {"@type": "Answer", "text": "Für einen optimalen Energieschub empfiehlt sich eine Serie von 3 bis 5 Infusionen im Abstand von 1 bis 2 Wochen. Zur Erhaltung genügt eine monatliche Auffrischung."}}, {"@type": "Question", "name": "Gibt es Kontraindikationen?", "acceptedAnswer": {"@type": "Answer", "text": "Vor jeder Infusion prüft Dipl. Arzt Awad Abuawad eventuelle Vorerkrankungen (z.B. Niereninsuffizienz, Herzschwäche oder G6PD-Mangel bei Vitamin C), um absolute Sicherheit zu garantieren."}}]};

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
