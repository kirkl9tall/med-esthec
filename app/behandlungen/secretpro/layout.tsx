import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SecretPro Zürich — RF-Microneedling Laser | MedEsthec",
  description: "SecretPro in Zürich Seefeld: Einzigartige Kombination aus fraktioniertem CO2-Laser und Radiofrequenz-Microneedling zur Hauterneuerung & Narbentherapie.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/secretpro",
  },
  openGraph: {
    title: "SecretPro Zürich — RF-Microneedling Laser | MedEsthec",
    description: "SecretPro in Zürich Seefeld: Einzigartige Kombination aus fraktioniertem CO2-Laser und Radiofrequenz-Microneedling zur Hauterneuerung & Narbentherapie.",
    url: "https://www.med-esthec.ch/behandlungen/secretpro",
    images: [{ url: "/secretpro.webp", width: 1200, height: 630, alt: "SecretPro — RF-Microneedling & CO2-Laser in Zürich — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SecretPro Zürich — RF-Microneedling Laser | MedEsthec",
    description: "SecretPro in Zürich Seefeld: Einzigartige Kombination aus fraktioniertem CO2-Laser und Radiofrequenz-Microneedling zur Hauterneuerung & Narbentherapie.",
    images: ["/secretpro.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/secretpro#procedure", "name": "SecretPro — RF-Microneedling & CO2-Laser in Zürich", "description": "SecretPro in Zürich Seefeld: Einzigartige Kombination aus fraktioniertem CO2-Laser und Radiofrequenz-Microneedling zur Hauterneuerung & Narbentherapie.", "url": "https://www.med-esthec.ch/behandlungen/secretpro", "image": "https://www.med-esthec.ch/secretpro.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "SecretPro Refine (Reines RF-Microneedling)", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "SecretPro Ultra (Fraktionierter CO2-Laser)", "price": "800", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "SecretPro Revive (Kombination CO2 + RF)", "price": "1100", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Aknenarben-Spezialbehandlung", "price": "150", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine SecretPro-Behandlung bei MedEsthec Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "SecretPro Refine (RF-Microneedling) beginnt ab CHF 450.–. SecretPro Ultra (CO2-Laser) kostet CHF 800.– und die Maximalkombination SecretPro Revive CHF 1'100.– pro Sitzung."}}, {"@type": "Question", "name": "Wie viele Tage Ausfallzeit muss ich einplanen?", "acceptedAnswer": {"@type": "Answer", "text": "Bei Refine (RF-Microneedling) beträgt die Ausfallzeit nur ca. 24 bis 48 Stunden (leichte Rötung). Bei Ultra oder Revive (mit CO2-Laser) schuppt sich die Haut für ca. 4 bis 6 Tage ab; ab Tag 3 kann Make-up getragen werden."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Durch die Vorbehandlung mit einer hochkonzentrierten medizinischen Betäubungscreme ist die Behandlung gut erträglich. Sie spüren leichte Hitze- und Druckimpulse."}}, {"@type": "Question", "name": "Wie viele Sitzungen sind für Narben oder Hautstraffung nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Für optimale Ergebnisse empfehlen wir 2 bis 3 Behandlungen im Abstand von ca. 4 bis 6 Wochen."}}, {"@type": "Question", "name": "Wann sind die Ergebnisse sichtbar?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Verfeinerung des Hautbildes ist nach ca. 1 bis 2 Wochen sichtbar. Der eigentliche Straffungs- und Narbenglättungseffekt baut sich über 3 bis 6 Monate auf."}}]};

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
