import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ zu Botox, Hyaluron & Endolifting | MedEsthec",
  description: "Häufige Fragen zu Botox, Hyaluron, Lipolyse und Endolifting bei MedEsthec Zürich Seefeld: Preise, Behandlungsablauf & Nachsorge. Jetzt informieren.",
  keywords: [
    "Botox Zürich Preise", "Fett-weg-Spritze Kosten", "Endolifting Preise Schweiz",
    "PRP Behandlung Preise", "Mesotherapie Kosten", "FAQ Ästhetische Medizin Zürich",
    "Hyperhidrose Behandlung Zürich", "Botox günstig Zürich", "Lipolyse Preise",
  ],
  alternates: {
    canonical: "https://www.med-esthec.ch/faq",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
