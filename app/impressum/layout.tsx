import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Impressum — MedEsthec Zürich | Rechtliche Hinweise" },
  description: "Impressum der Praxis MedEsthec Zürich: Angaben gemäss Schweizer Recht, Praxisleitung Dipl. Arzt Awad Abuawad, Seefeldstrasse 187, 8008 Zürich.",
  alternates: {
    canonical: "https://www.med-esthec.ch/impressum",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ImpressumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
