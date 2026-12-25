import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Radiofrequenz SECTUM Zürich — Hautstraffung | MedEsthec",
  description: "Bipolare Radiofrequenz mit SECTUM in Zürich Seefeld: Nicht-invasive Hautstraffung & Kollagenbildung für Gesicht & Körper ohne Ausfallzeit.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/radiofrequenz",
  },
  openGraph: {
    title: "Radiofrequenz SECTUM Zürich — Hautstraffung | MedEsthec",
    description: "Bipolare Radiofrequenz mit SECTUM in Zürich Seefeld: Nicht-invasive Hautstraffung & Kollagenbildung für Gesicht & Körper ohne Ausfallzeit.",
    url: "https://www.med-esthec.ch/behandlungen/radiofrequenz",
    images: [{ url: "/radiofrequenz.jpg", width: 1200, height: 630, alt: "Bipolare Radiofrequenz SECTUM in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radiofrequenz SECTUM Zürich — Hautstraffung | MedEsthec",
    description: "Bipolare Radiofrequenz mit SECTUM in Zürich Seefeld: Nicht-invasive Hautstraffung & Kollagenbildung für Gesicht & Körper ohne Ausfallzeit.",
    images: ["/radiofrequenz.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/radiofrequenz#procedure", "name": "Bipolare Radiofrequenz SECTUM in Zürich Seefeld", "description": "Bipolare Radiofrequenz mit SECTUM in Zürich Seefeld: Nicht-invasive Hautstraffung & Kollagenbildung für Gesicht & Körper ohne Ausfallzeit.", "url": "https://www.med-esthec.ch/behandlungen/radiofrequenz", "image": "https://www.med-esthec.ch/radiofrequenz.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Gesichtsstraffung & Wangenlift", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Hals & Doppelkinn Konturierung", "price": "350", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Augenbereich & Tränensäcke", "price": "300", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "3er-Kur Vorteilspaket", "price": "9003", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was kostet die Radiofrequenz-Behandlung bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Einzelsitzung für Gesicht oder Hals beginnt ab CHF 350.–. Eine empfohlene 3er-Kur bieten wir für CHF 900.– an."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, ganz im Gegenteil: Die Behandlung ist vollkommen schmerzfrei und wird von den meisten Patientinnen als sehr angenehm und entspannend empfunden."}}, {"@type": "Question", "name": "Wie viele Sitzungen sind für ein dauerhaftes Ergebnis nötig?", "acceptedAnswer": {"@type": "Answer", "text": "Wir empfehlen eine Kur von 3 bis 6 Sitzungen im Abstand von jeweils 1 bis 2 Wochen. Zur Erhaltung genügt eine Auffrischung alle 3 bis 6 Monate."}}, {"@type": "Question", "name": "Gibt es Ausfallzeiten?", "acceptedAnswer": {"@type": "Answer", "text": "Nein, es gibt keinerlei Ausfallzeit. Die Haut kann direkt nach der Behandlung leicht rosig durchblutet sein, was nach 30 bis 60 Minuten vollständig abklingt."}}, {"@type": "Question", "name": "Für wen ist SECTUM besonders geeignet?", "acceptedAnswer": {"@type": "Answer", "text": "Ideal für Personen mit beginnender bis mittlerer Gewebeerschlaffung an Wangen, Hals, Augen oder Doppelkinn, die eine nadelfreie, sanfte Methode bevorzugen."}}]};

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
