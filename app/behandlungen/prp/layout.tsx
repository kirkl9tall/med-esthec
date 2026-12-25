import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PRP Behandlung Zürich — Vampir-Lifting | MedEsthec",
  description: "PRP Behandlung in Zürich Seefeld: 100% biologische Eigenbluttherapie gegen Haarausfall & für Hautverjüngung ab CHF 350.–. Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/prp",
  },
  openGraph: {
    title: "PRP Behandlung Zürich — Vampir-Lifting | MedEsthec",
    description: "PRP Behandlung in Zürich Seefeld: 100% biologische Eigenbluttherapie gegen Haarausfall & für Hautverjüngung ab CHF 350.–. Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/prp",
    images: [{ url: "/prp-before-after.webp", width: 1200, height: 630, alt: "PRP Eigenbluttherapie in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PRP Behandlung Zürich — Vampir-Lifting | MedEsthec",
    description: "PRP Behandlung in Zürich Seefeld: 100% biologische Eigenbluttherapie gegen Haarausfall & für Hautverjüngung ab CHF 350.–. Dipl. Arzt Abuawad.",
    images: ["/prp-before-after.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/prp#procedure", "name": "PRP Eigenbluttherapie in Zürich Seefeld", "description": "PRP Behandlung in Zürich Seefeld: 100% biologische Eigenbluttherapie gegen Haarausfall & für Hautverjüngung ab CHF 350.–. Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/prp", "image": "https://www.med-esthec.ch/prp-before-after.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Vampir-Lifting Gesicht (Full Face)", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "PRP gegen Haarausfall (Kopfhaut)", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Hals & Dekolleté Regeneration", "price": "400", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Augenringe & Tränenfurche", "price": "350", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet eine PRP-Behandlung in Zürich bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Eine PRP-Sitzung für das Gesicht oder die Kopfhaut kostet ab CHF 350.–. Ein empfohlenes 3er-Paket bieten wir für CHF 950.– an."}}, {"@type": "Question", "name": "Gibt es bei PRP Risiken von Allergien?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, da es sich zu 100 % um Ihr eigenes Blutplasma handelt, gibt es keinerlei allergische Reaktionen oder Abstossungsrisiken."}}, {"@type": "Question", "name": "Wie viele Behandlungen sind nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Wir empfehlen eine Initialkur von 3 Sitzungen im Abstand von jeweils 4 Wochen. Zur Aufrechterhaltung der Resultate genügt eine Auffrischung 1 bis 2 Mal pro Jahr."}}, {"@type": "Question", "name": "Hilft PRP auch bei erblich bedingtem Haarausfall (androgenetische Alopezie)?", "acceptedAnswer": {"@type": "Answer", "text": "Ja, wissenschaftliche Studien belegen, dass die Wachstumsfaktoren im PRP die Haarwurzeln reaktivieren, die Blutversorgung der Follikel verbessern und den Haarausfall bei Frauen und Männern effektiv verlangsamen oder stoppen können."}}, {"@type": "Question", "name": "Gibt es Ausfallzeiten nach dem Vampir-Lifting?", "acceptedAnswer": {"@type": "Answer", "text": "Minimale Schwellungen oder Rötungen klingen meist nach 12 bis 24 Stunden ab. Sie sind am Folgetag wieder voll gesellschaftsfähig."}}]};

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
