import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyperhidrose Zürich — Botox gegen Schwitzen | MedEsthec",
  description: "Hyperhidrose in Zürich Seefeld: Botox gegen starkes Schwitzen der Achseln. Bis zu 95% Schweissreduktion für 6–12 Monate bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/hyperhidrosis",
  },
  openGraph: {
    title: "Hyperhidrose Zürich — Botox gegen Schwitzen | MedEsthec",
    description: "Hyperhidrose in Zürich Seefeld: Botox gegen starkes Schwitzen der Achseln. Bis zu 95% Schweissreduktion für 6–12 Monate bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/hyperhidrosis",
    images: [{ url: "/botox.jpeg", width: 1200, height: 630, alt: "Hyperhidrose Behandlung in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyperhidrose Zürich — Botox gegen Schwitzen | MedEsthec",
    description: "Hyperhidrose in Zürich Seefeld: Botox gegen starkes Schwitzen der Achseln. Bis zu 95% Schweissreduktion für 6–12 Monate bei Dipl. Arzt Abuawad.",
    images: ["/botox.jpeg"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/hyperhidrosis#procedure", "name": "Hyperhidrose Behandlung in Zürich Seefeld", "description": "Hyperhidrose in Zürich Seefeld: Botox gegen starkes Schwitzen der Achseln. Bis zu 95% Schweissreduktion für 6–12 Monate bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/hyperhidrosis", "image": "https://www.med-esthec.ch/botox.jpeg", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Axilläre Hyperhidrose (beide Achseln)", "price": "700", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Palmare Hyperhidrose (Hände)", "price": "150", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Plantare Hyperhidrose (Füsse)", "price": "150", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Kombination mit Faltenbehandlung", "price": "150", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Wie viel kostet die Hyperhidrose-Behandlung bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Die Behandlung beider Achseln mit hochdosiertem Qualitäts-Botox kostet pauschal CHF 700.–. Der Preis beinhaltet die Voruntersuchung, das Medikament sowie eine Nachkontrolle nach 14 Tagen."}}, {"@type": "Question", "name": "Wann setzt die Wirkung ein und wie lange hält sie an?", "acceptedAnswer": {"@type": "Answer", "text": "Die Schweissreduktion beginnt nach 2 bis 4 Tagen spürbar und erreicht nach ca. 10 bis 14 Tagen ihr volles Maximum. Die Wirkung hält im Durchschnitt 6 bis 12 Monate an."}}, {"@type": "Question", "name": "Ist die Behandlung schmerzhaft?", "acceptedAnswer": {"@type": "Answer", "text": "Die Injektionen in die Achselhöhle erfolgen mit extrem dünnen Spezialnadeln. Die meisten Patienten verspüren nur ein leichtes Pieksen, das dank lokaler Kühlung oder Betäubungscreme problemlos toleriert wird."}}, {"@type": "Question", "name": "Ist es schädlich für den Körper, wenn die Achseln nicht mehr schwitzen?", "acceptedAnswer": {"@type": "Answer", "text": "Nein. Die Achselhöhlen machen weniger als 1–2 % der gesamten Körperoberfläche aus. Die lebenswichtige Thermoregulation des Körpers wird problemlos über die restlichen Millionen Schweissdrüsen der Haut gewährleistet."}}, {"@type": "Question", "name": "Was muss ich vor und nach der Behandlung beachten?", "acceptedAnswer": {"@type": "Answer", "text": "Rasieren Sie die Achseln bitte 24 Stunden vor dem Termin. Nach der Behandlung sollten Sie für 24 Stunden auf schweisstreibenden Sport, Sauna und Deodorants mit Alkohol verzichten."}}]};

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
