import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hylase Zürich — Filler sicher auflösen | MedEsthec",
  description: "Hylase Behandlung in Zürich Seefeld: Gezieltes und sicheres Auflösen von Hyaluronsäure-Fillern bei Asymmetrien oder Überkorrekturen. Schnelle Hilfe.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/hylase",
  },
  openGraph: {
    title: "Hylase Zürich — Filler sicher auflösen | MedEsthec",
    description: "Hylase Behandlung in Zürich Seefeld: Gezieltes und sicheres Auflösen von Hyaluronsäure-Fillern bei Asymmetrien oder Überkorrekturen. Schnelle Hilfe.",
    url: "https://www.med-esthec.ch/behandlungen/hylase",
    images: [{ url: "/hylase.jpg", width: 1200, height: 630, alt: "Hylase (Hyaluronidase) — Filler-Korrektur in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hylase Zürich — Filler sicher auflösen | MedEsthec",
    description: "Hylase Behandlung in Zürich Seefeld: Gezieltes und sicheres Auflösen von Hyaluronsäure-Fillern bei Asymmetrien oder Überkorrekturen. Schnelle Hilfe.",
    images: ["/hylase.jpg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/hylase#procedure", "name": "Hylase (Hyaluronidase) — Filler-Korrektur in Zürich Seefeld", "description": "Hylase Behandlung in Zürich Seefeld: Gezieltes und sicheres Auflösen von Hyaluronsäure-Fillern bei Asymmetrien oder Überkorrekturen. Schnelle Hilfe.", "url": "https://www.med-esthec.ch/behandlungen/hylase", "image": "https://www.med-esthec.ch/hylase.jpg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Korrektur von Schlauchbootlippen", "price": "200", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Behandlung des Tyndall-Effekts", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Korrektur von Asymmetrien", "price": "250", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Medizinisches Notfallmanagement", "price": "150", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Wie schnell wirkt Hylase?", "acceptedAnswer": {"@type": "Answer", "text": "Hyaluronidase beginnt unmittelbar nach der Injektion mit dem Abbau der Hyaluronsäure. Erste Erweichungen spürt man nach wenigen Stunden; der vollständige Abbauprozess ist nach ca. 24 bis 48 Stunden abgeschlossen."}}, {"@type": "Question", "name": "Baut Hylase auch mein körpereigenes Hyaluron ab?", "acceptedAnswer": {"@type": "Answer", "text": "Hylase spaltet vorrangig das künstlich eingebrachte, konzentrierte Hyaluron-Gel. Sollten geringe Mengen körpereigenen Hyalurons mit abgebaut werden, bildet der Körper diesen natürlichen Stoff innerhalb von wenigen Tagen vollständig wieder nach."}}, {"@type": "Question", "name": "Was kostet eine Hylase-Behandlung in Zürich?", "acceptedAnswer": {"@type": "Answer", "text": "Die Kosten beginnen ab CHF 200.– für kleinere Zonen wie Lippenknoten. Bei grösseren Arealen oder komplexen Korrekturen von Fremdbehandlungen liegt der Preis meist bei CHF 250.– bis CHF 350.–."}}, {"@type": "Question", "name": "Wann kann ich nach Hylase wieder neue Lippen spritzen lassen?", "acceptedAnswer": {"@type": "Answer", "text": "Wir empfehlen eine Wartezeit von mindestens 10 bis 14 Tagen, damit das Gewebe vollständig zur Ruhe kommt und keine Restenzyme mehr aktiv sind. Danach kann ein sauberer, ästhetischer Neuaufbau erfolgen."}}, {"@type": "Question", "name": "Ist ein Allergietest vor Hylase zwingend erforderlich?", "acceptedAnswer": {"@type": "Answer", "text": "Da Hyaluronidase ein tierisches oder rekombinantes Enzym ist, führen wir vor der Erstanwendung routinemässig einen kleinen Hauttest durch, um Überempfindlichkeiten sicher auszuschliessen."}}]};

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
