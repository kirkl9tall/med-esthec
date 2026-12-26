import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alle Behandlungen — Ästhetische Medizin | MedEsthec",
  description: "Alle ästhetischen Behandlungen bei MedEsthec Zürich: Faltenbehandlung, Hyaluron, PRP, Lipolyse & Endolifting. Minimal invasiv ohne OP. Jetzt Termin buchen.",
  keywords: [
    "Ästhetische Behandlungen Zürich", "Medizinische Ästhetik Zürich", "Medical Aesthetics Zürich",
    "Ästhetik Zürich", "Medical Aesthetics", "Ästhetische Medizin", "Medizinische Kosmetik Zürich",
    "Präzise ästhetische Behandlungen Zürich", "Minimalinvasive ästhetische Behandlungen Schweiz",
    "Kombinationstherapie Ästhetik Schweiz", "Non invasive ästhetische Behandlungen Schweiz",
    "Ästhetische Behandlung natürliche Ergebnisse Zürich", "Ästhetische Beratung Zürich",
    "Advanced Aesthetics Zürich", "Best aesthetic clinic Zürich", "Facial Aesthetics Zürich",
    "Injectables Zürich", "Med Cosmetic Zürich", "Med Kosmetik Zürich", "Med Beauty Swiss",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/behandlungen",
  },
  openGraph: {
    title: "Alle Behandlungen — Ästhetische Medizin Zürich | MedEsthec",
    description: "Faltenbehandlung, Hyaluron, PRP, Mesotherapie, Lipolyse, Endolifting & mehr. Preise & Details. MedEsthec Seefeld Zürich.",
    url: "https://www.med-esthec.ch/behandlungen",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.med-esthec.ch/behandlungen/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Startseite",
      item: "https://www.med-esthec.ch",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Behandlungen",
      item: "https://www.med-esthec.ch/behandlungen",
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
