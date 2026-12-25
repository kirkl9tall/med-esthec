import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ZO® Skin Health Zürich — Medizinische Hautpflege | MedEsthec",
  description: "ZO® Skin Health in Zürich Seefeld: Medizinische Hautpflegekonzepte nach Dr. Zein Obagi für gesunde, verjüngte Haut. Beratung bei Dipl. Arzt Awad Abuawad.",
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen/zo-skinhealth",
  },
  openGraph: {
    title: "ZO® Skin Health Zürich — Medizinische Hautpflege | MedEsthec",
    description: "ZO® Skin Health in Zürich Seefeld: Medizinische Hautpflegekonzepte nach Dr. Zein Obagi für gesunde, verjüngte Haut. Beratung bei Dipl. Arzt Awad Abuawad.",
    url: "https://www.med-esthec.ch/behandlungen/zo-skinhealth",
    images: [{ url: "/zo_skinhealth.webp", width: 1200, height: 630, alt: "ZO® Skin Health in Zürich Seefeld — MedEsthec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZO® Skin Health Zürich — Medizinische Hautpflege | MedEsthec",
    description: "ZO® Skin Health in Zürich Seefeld: Medizinische Hautpflegekonzepte nach Dr. Zein Obagi für gesunde, verjüngte Haut. Beratung bei Dipl. Arzt Awad Abuawad.",
    images: ["/zo_skinhealth.webp"],
  },
};

const jsonLd = {"@context": "https://schema.org", "@type": "MedicalProcedure", "@id": "https://www.med-esthec.ch/behandlungen/zo-skinhealth#procedure", "name": "ZO® Skin Health in Zürich Seefeld", "description": "ZO® Skin Health in Zürich Seefeld: Medizinische Hautpflegekonzepte nach Dr. Zein Obagi für gesunde, verjüngte Haut. Beratung bei Dipl. Arzt Awad Abuawad.", "url": "https://www.med-esthec.ch/behandlungen/zo-skinhealth", "image": "https://www.med-esthec.ch/zo_skinhealth.webp", "procedureType": "https://schema.org/NoninvasiveProcedure", "status": "EventScheduled", "provider": {"@type": "MedicalClinic", "@id": "https://www.med-esthec.ch/#clinic", "name": "MedEsthec Zürich", "address": {"@type": "PostalAddress", "streetAddress": "Seefeldstrasse 187", "addressLocality": "Zürich", "postalCode": "8008", "addressCountry": "CH"}, "telephone": "+41442440990"}, "offers": [{"@type": "Offer", "name": "Anti-Aging & Faltenreduktion", "price": "180", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Pigmentkontrolle & Melasma", "price": "200", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Akne- & Talgregulations-Therapie", "price": "160", "priceCurrency": "CHF"}, {"@type": "Offer", "name": "Rosazea & Rötungs-Beruhigung", "price": "180", "priceCurrency": "CHF"}]};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Was unterscheidet ZO® Skin Health von normaler Kosmetik?", "acceptedAnswer": {"@type": "Answer", "text": "ZO® Skin Health enthält medizinisch wirksame Konzentrationen von Retinol, Alphahydroxysäuren und Peptiden, die tiefer in die Haut eindringen und die zelluläre Funktion reprogrammieren, anstatt die Haut nur oberflächlich zu fetten."}}, {"@type": "Question", "name": "Was bedeutet 'Getting Skin Ready' (GSR)?", "acceptedAnswer": {"@type": "Answer", "text": "GSR ist das Fundament gesunder Haut: Reinigung, Peeling und Talgkontrolle. Durch diese drei Schritte wird die Barrierefunktion optimiert und die Haut ideal auf die Aufnahme nachfolgender Wirkstoffe vorbereitet."}}, {"@type": "Question", "name": "Reagiert die Haut bei Behandlungsbeginn mit Schuppung oder Rötung?", "acceptedAnswer": {"@type": "Answer", "text": "Ja, bei therapeutischen Retinol-Protokollen ist eine vorübergehende Rötung, Trockenheit und feine Schuppung ('Antizipierte Reaktion') in den ersten 2 bis 6 Wochen normal und erwünscht: Sie zeigt an, dass alte, geschädigte Zellen abgestossen werden."}}, {"@type": "Question", "name": "Wie viel kosten ZO® Skin Health Produkte bei MedEsthec?", "acceptedAnswer": {"@type": "Answer", "text": "Basisprodukte beginnen ab ca. CHF 60.– bis CHF 90.–, hochwirksame Retinol-Seren und therapeutische Spezialcremes liegen zwischen CHF 140.– und CHF 240.–. Die ärztliche Beratung ist bei Produktkauf kostenfrei."}}, {"@type": "Question", "name": "Können ZO® Produkte mit Botox oder Laserbehandlungen kombiniert werden?", "acceptedAnswer": {"@type": "Answer", "text": "Ja, absolut. Eine durch ZO vorbereitete, gesunde Haut heilt nach Laserbehandlungen (wie SecretPro oder Endolifting) deutlich schneller und reagiert noch besser auf ästhetische Injektionen."}}]};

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
