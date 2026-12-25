import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Datenschutzerklärung — MedEsthec Zürich | Datenschutz & DSG" },
  description: "Datenschutzerklärung der Praxis MedEsthec Zürich: Informationen zur Bearbeitung von Personendaten gemäss Schweizer Datenschutzgesetz (DSG).",
  alternates: {
    canonical: "https://www.med-esthec.ch/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
