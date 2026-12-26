import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hyperhidrose Zürich — Ärztliche Beratung | MedEsthec",
  description: "Hyperhidrose in Zürich Seefeld: Ärztliche Beratung bei übermässigem Schwitzen an Achseln, Händen oder Füssen. Persönlicher Termin bei Dipl. Arzt Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/hyperhidrosis",
  },
  openGraph: {
    title: "Hyperhidrose Zürich — Ärztliche Beratung | MedEsthec",
    description: "Hyperhidrose in Zürich Seefeld: Ärztliche Beratung bei übermässigem Schwitzen an Achseln, Händen oder Füssen. Persönlicher Termin bei Dipl. Arzt Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/hyperhidrosis",
    images: [{ url: "/beratung.webp", width: 1200, height: 630, alt: "Hyperhidrose: Ärztliche Beratung in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyperhidrose Zürich — Ärztliche Beratung | MedEsthec",
    description: "Hyperhidrose in Zürich Seefeld: Ärztliche Beratung bei übermässigem Schwitzen an Achseln, Händen oder Füssen. Persönlicher Termin bei Dipl. Arzt Abuawad.",
    images: ["/beratung.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/hyperhidrosis#procedure", "name": "Hyperhidrose: Ärztliche Beratung in Zürich Seefeld", "description": "Hyperhidrose in Zürich Seefeld: Ärztliche Beratung bei übermässigem Schwitzen an Achseln, Händen oder Füssen. Persönlicher Termin bei Dipl. Arzt Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/hyperhidrosis", "image": "https://www.med-esthec.ch/beratung.webp", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was ist Hyperhidrose?", "acceptedAnswer": {"@type": "Answer", "text": "Als Hyperhidrose bezeichnet man übermässiges Schwitzen. Es kann zum Beispiel an den Achseln, Händen oder Füssen auftreten."}}, {"@type": "Question", "name": "Wann ist eine ärztliche Beratung sinnvoll?", "acceptedAnswer": {"@type": "Answer", "text": "Eine Beratung ist sinnvoll, wenn das Schwitzen Sie im Beruf oder im Privatleben belastet oder herkömmliche Deodorants nicht ausreichen."}}, {"@type": "Question", "name": "Wie viel kostet das Beratungsgespräch?", "acceptedAnswer": {"@type": "Answer", "text": "Die Erstberatung kostet CHF 100.–."}}, {"@type": "Question", "name": "Wie vereinbare ich einen Beratungstermin?", "acceptedAnswer": {"@type": "Answer", "text": "Sie können Ihren Termin online buchen oder telefonisch unter 044 244 09 90 vereinbaren."}}]};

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
