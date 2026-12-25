import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Qualität, Bewilligungen & Zertifizierung — MedEsthec Zürich" },
  description: "Offizielle Schweizer Qualitätsstandards, kantonale Praxisbewilligung der Gesundheitsdirektion Zürich, 100% Swissmedic-zugelassene Originalpräparate und approbierte ärztliche Leitung bei MedEsthec Zürich.",
  alternates: {
    canonical: "https://www.med-esthec.ch/qualitaet-zertifizierung",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Qualität, Bewilligungen & Zertifizierung | MedEsthec Zürich",
    description: "Schweizer Qualitätsstandards, kantonale Praxisbewilligung & 100% Swissmedic-zugelassene Originalpräparate.",
    url: "https://www.med-esthec.ch/qualitaet-zertifizierung",
    siteName: "MedEsthec Zürich",
    locale: "de_CH",
    type: "website",
  },
};

export default function QualitaetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
