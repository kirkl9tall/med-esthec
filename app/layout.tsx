import type { Metadata } from "next";
import CookieBanner from "@/components/CookieBanner";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingAppointmentBar from "@/components/FloatingAppointmentBar";
import { DM_Sans, DM_Serif_Display, Cormorant_Garamond } from 'next/font/google';
import Script from 'next/script';
import "./globals.css";

const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-sans', display: 'swap' });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: ['400'], style: ['normal', 'italic'], variable: '--font-dm-serif', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400'], style: ['normal', 'italic'], variable: '--font-cormorant', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: "MedEsthec Zürich — Praxis für Ästhetische Medizin",
    template: "%s",
  },
  description: "MedEsthec Zürich Seefeld: Praxis für ästhetische Medizin. Botox, Hyaluron, Endolifting & PRP bei Dipl. Arzt Awad Abuawad. Jetzt online buchen.",
  keywords: [
    "Ästhetische Medizin Zürich",
    "Botox Behandlung Zürich",
    "Hyaluron Filler Zürich",
    "Endolifting Zürich",
    "Laser Haarentfernung Zürich",
    "MedEsthec",
    "Dipl. Arzt Awad Abuawad",
  ],
  authors: [{ name: "Dipl. Arzt Awad Abuawad" }],
  creator: "MedEsthec",
  metadataBase: new URL("https://www.med-esthec.ch"),

  openGraph: {
    type: "website",
    locale: "de_CH",
    url: "https://www.med-esthec.ch",
    siteName: "MedEsthec Zürich",
    title: "MedEsthec Zürich — Praxis für Ästhetische Medizin",
    description: "Botox, Hyaluron, PRP, Mesotherapie, Lipolyse & Endolifting in Zürich Seefeld. Dipl. Arzt Awad Abuawad — minimal invasive Behandlungen, natürliche Ergebnisse.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MedEsthec Zürich — Ästhetische Medizin" }],
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "j126xqksMN_1C1fwBJiSUM5uoxLs4eBdVJiZ5mFnEIQ",
  },
  alternates: {
    canonical: "https://www.med-esthec.ch",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": "https://www.med-esthec.ch/#clinic",
  "mainEntityOfPage": "https://www.med-esthec.ch",
  name: "MedEsthec Zürich",
  alternateName: ["Med Esthetic Zürich", "Med Esthec", "MedEsthec"],
  description: "Praxis für ästhetische Medizin in Zürich Seefeld. Botox, Hyaluron, Filler, PRP, Mesotherapie, Lipolyse (Fett-weg-Spritze), Endolifting und Laser-Haarentfernung. Dipl. Arzt Awad Abuawad — natürliche Ergebnisse, minimal invasiv, ohne OP.",
  url: "https://www.med-esthec.ch",
  telephone: "+41442440990",
  email: "info@med-esthec.ch",
  image: "https://www.med-esthec.ch/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Seefeldstrasse 187",
    addressLocality: "Zürich",
    postalCode: "8008",
    addressRegion: "ZH",
    addressCountry: "CH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.3568,
    longitude: 8.5541,
  },
  hasMap: "https://maps.google.com/?q=Seefeldstrasse+187+8008+Zürich",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "14:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "14:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "13:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "14:00", closes: "18:00" },
  ],
  founder: {
    "@type": "Physician",
    "@id": "https://www.med-esthec.ch/#dr-awad-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    alternateName: ["Awad Abuawad", "Abuawad Awad", "Dr. Abuawad"],
    jobTitle: "Praxisleitung & Ästhetische Medizin",
    worksFor: { "@id": "https://www.med-esthec.ch/#clinic" },
  },
  employee: [
    {
      "@type": "Physician",
      "@id": "https://www.med-esthec.ch/#dr-awad-abuawad",
      name: "Dipl. Arzt Awad Abuawad",
      alternateName: ["Awad Abuawad", "Abuawad Awad"],
      jobTitle: "Praxisleitung & Ästhetische Medizin",
      worksFor: { "@id": "https://www.med-esthec.ch/#clinic" },
    },
  ],
  availableService: [
    { "@type": "MedicalTherapy", name: "Botox Behandlung Zürich", url: "https://www.med-esthec.ch/behandlungen/botox" },
    { "@type": "MedicalTherapy", name: "Hyaluronsäure Filler Zürich", url: "https://www.med-esthec.ch/behandlungen/hyaluron" },
    { "@type": "MedicalTherapy", name: "PRP Behandlung Zürich", url: "https://www.med-esthec.ch/behandlungen/prp" },
    { "@type": "MedicalTherapy", name: "Mesotherapie Zürich", url: "https://www.med-esthec.ch/behandlungen/mesotherapie" },
    { "@type": "MedicalTherapy", name: "Lipolyse Zürich", url: "https://www.med-esthec.ch/behandlungen/lipolyse" },
    { "@type": "MedicalTherapy", name: "Endolifting Zürich", url: "https://www.med-esthec.ch/behandlungen/endolifting" },
    { "@type": "MedicalTherapy", name: "Faltenbehandlung Zürich", url: "https://www.med-esthec.ch/behandlungen/falten" },
    { "@type": "MedicalTherapy", name: "Laser Haarentfernung Zürich", url: "https://www.med-esthec.ch/behandlungen/haarentfernung" },
    { "@type": "MedicalTherapy", name: "Hyperhidrose Behandlung Zürich", url: "https://www.med-esthec.ch/behandlungen/hyperhidrosis" },
  ],
  medicalSpecialty: "Aesthetic Medicine",
  priceRange: "CHF 80–2200",
  currenciesAccepted: "CHF",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  areaServed: [
    { "@type": "City", name: "Zürich" },
    { "@type": "State", name: "Kanton Zürich" },
    { "@type": "Country", name: "Schweiz" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "47",
    bestRating: "5",
  },
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.med-esthec.ch/#website",
  name: "MedEsthec Zürich",
  url: "https://www.med-esthec.ch",
  inLanguage: "de-CH",
  publisher: { "@id": "https://www.med-esthec.ch/#clinic" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${dmSans.variable} ${dmSerif.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
      </head>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-QMNM0FK3DV" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QMNM0FK3DV');
          `}
        </Script>
        {children}
        <CookieBanner />
        <ScrollToTop />
        <FloatingAppointmentBar />
      </body>
    </html>
  );
}



