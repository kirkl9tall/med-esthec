import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyaluron Zürich — Lippen und Volumenaufbau | MedEsthec",
  description: "Hyaluron Filler in Zürich Seefeld: Lippen aufspritzen, Wangenaufbau, Jawline & Nasolabialfalten ab CHF 450.– bei Dipl. Arzt Abuawad. Jetzt Termin buchen.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/hyaluron",
  },
  openGraph: {
    title: "Hyaluron Zürich — Lippen und Volumenaufbau | MedEsthec",
    description: "Hyaluron Filler in Zürich Seefeld: Lippen aufspritzen, Wangenaufbau, Jawline & Nasolabialfalten ab CHF 450.– bei Dipl. Arzt Abuawad. Jetzt Termin buchen.",
    url: "https://www.med-esthec.ch/behandlungen/hyaluron",
    images: [{ url: "/hyaluron.jpg", width: 1200, height: 630, alt: "Hyaluronsäure-Filler in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyaluron Zürich — Lippen und Volumenaufbau | MedEsthec",
    description: "Hyaluron Filler in Zürich Seefeld: Lippen aufspritzen, Wangenaufbau, Jawline & Nasolabialfalten ab CHF 450.– bei Dipl. Arzt Abuawad. Jetzt Termin buchen.",
    images: ["/hyaluron.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/hyaluron#procedure", "name": "Hyaluronsäure-Filler in Zürich Seefeld", "description": "Hyaluron Filler in Zürich Seefeld: Lippen aufspritzen, Wangenaufbau, Jawline & Nasolabialfalten ab CHF 450.– bei Dipl. Arzt Abuawad. Jetzt Termin buchen.", "url": "https://www.med-esthec.ch/behandlungen/hyaluron", "image": "https://www.med-esthec.ch/hyaluron.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Lippenunterspritzung & French Lip", "price": "450", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Wangenaufbau & Midface Lift", "price": "750", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Jawline Konturierung & Kinnaufbau", "price": "800", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Tränenfurche & Augenringe", "price": "550", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Wie viel kostet eine Hyaluron-Behandlung bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Lippenunterspritzungen und Faltenkorrekturen mit 1,0 ml Premium-Hyaluron beginnen ab CHF 450.–. Wangenaufbau beginnt ab CHF 750.–, Jawline-Konturierung ab CHF 800.– und die Tränenfurche bei CHF 550.–."}}, {"@type": "Question", "name": "Wie lange hält das Hyaluron-Ergebnis an?", "acceptedAnswer": {"@type": "Answer", "text": "An den Lippen hält das Volumen zwischen 6 und 9 Monaten, im Bereich der Wangen, Jawline und Nasolabialfalten 12 bis 18 Monate, da der Körper das Gel langsam biologisch abbaut."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Durch Betäubungscreme und das im Filler enthaltene Lidocain ist der Einstich kaum schmerzhaft. Die meisten Patientinnen empfinden nur einen leichten Druck."}}, {"@type": "Question", "name": "Was passiert, wenn mir das Ergebnis nicht gefällt?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluronsäure ist vollständig reversibel. Im Notfall oder bei Korrekturwunsch kann der Filler mit dem Enzym Hylase (Hyaluronidase) innerhalb von Stunden spurlos aufgelöst werden."}}, {"@type": "Question", "name": "Welche Ausfallzeiten entstehen?", "acceptedAnswer": {"@type": "Answer", "text": "Es entstehen praktisch keine Ausfallzeiten. Leichte Schwellungen an den Lippen klingen nach 1 bis 2 Tagen ab."}}]};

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
