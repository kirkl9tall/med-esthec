"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { DataTable, PageHero, Tags } from "@/components/page";
import { BookingButton, Card, Leaf, Wrap } from "@/components/ui";
import type { Lang } from "@/lib/site";
import s from "@/components/page/page.module.css";

const TEXT = {
  de: {
    home: "Startseite",
    page: "Qualität & Zertifizierung",
    tag: "Offizielle Schweizer Qualitätsstandards",
    title: "Qualität, Bewilligungen & Zertifizierung",
    lead: "In der ästhetischen Medizin stehen Ihre Sicherheit, natürliche Ergebnisse und höchste medizinische Ethik an erster Stelle. MedEsthec Zürich vereint approbierte ärztliche Fachkompetenz, kantonale Bewilligung und 100% Swissmedic-zugelassene Originalpräparate.",
    products: "Transparenz der verwendeten Original-Wirkstoffe",
    productsText: "Im Schweizer Markt für ästhetische Medizin existieren grosse Qualitätsunterschiede. Bei MedEsthec Zürich verwenden wir ausschliesslich behördlich registrierte Schweizer Originalware aus gesicherter pharmazeutischer Herkunft:",
    ctaTitle: "Vertrauen Sie auf zertifizierte Schweizer Ärztekompetenz",
    ctaText: "Vereinbaren Sie ein persönliches, unverbindliches Beratungsgespräch an unserem Standort in Zürich Seefeld oder Altstetten.",
    book: "Jetzt Termin vereinbaren",
    badges: [
      "✓ Gesundheitsdirektion Zürich Aufsicht",
      "✓ 100% Ärztliche Durchführung (MedBG)",
      "✓ Swissmedic-zugelassene Originale",
    ],
    head: ["Behandlung", "Verwendeter Markenhersteller", "Zulassungsstatus", "Sicherheitsstandard"],
    pillars: [
      { title: "Ausschliesslich approbierte Ärzte", text: "Bei MedEsthec werden sämtliche Injektions- und Hightech-Behandlungen (Hyaluron, PRP, Endolifting) ausschliesslich von qualifizierten, in der Schweiz approbierten Ärzten durchgeführt – niemals von Assistenzpersonal oder Kosmetikerinnen." },
      { title: "Kantonale Praxisbewilligung ZH", text: "Unser Praxisstandort an der Seefeldstrasse 187 in Zürich besitzt die offizielle kantonale Praxis- und Berufsausübungsbewilligung der Gesundheitsdirektion des Kantons Zürich gemäss den strengen Anforderungen des kantonalen Gesundheitsgesetzes." },
      { title: "100% Swissmedic Originalpräparate", text: "Wir verwenden ausschliesslich klinisch geprüfte Originalpräparate weltweit führender Pharmahersteller (Galderma Restylane®, Merz Belotero®, Profhilo®). Jede Ampulle verfügt über eine transparente Chargen-Rückverfolgbarkeit." },
      { title: "Klinische Hygiene & Sterilisation", text: "Höchste Schweizer Hygienestandards: Validierte Sterilisationsprozesse, sterile Einmalkanülen, antiseptische OP-Präparation und zertifizierte PRP-Zentrifugationssysteme garantieren maximalen Schutz vor Infektionen." },
      { title: "Hyaluronidase & Notfallprotokoll", text: "Sicherheit bedeutet Vorbereitung: Unsere Praxis verfügt permanent über vorrätige Hyaluronidase (Hylase) zur sofortigen enzymatischen Auflösung von Hyaluronsäure im seltenen Fall von unerwünschten Reaktionen oder vaskulären Komplikationen." },
      { title: "Diskreter Schweizer Datenschutz", text: "Ihre Privatsphäre und Fotodokumentation sind ein sensibles Gut. Wir erfüllen das neue Schweizer Datenschutzgesetz (nDSG) zu 100%, nutzen sichere Schweizer Server und unterliegen der strikten ärztlichen Schweigepflicht." },
    ],
  },
  en: {
    home: "Home",
    page: "Quality & Certification",
    tag: "Official Swiss Quality Standards",
    title: "Quality, Licenses & Certification",
    lead: "In aesthetic medicine, your safety, natural results, and uncompromising medical ethics come first. MedEsthec Zurich combines licensed physician expertise, cantonal authorization, and 100% Swissmedic-approved authentic preparations.",
    products: "Transparency of Used Authentic Active Ingredients",
    productsText: "Quality standards vary across aesthetic practices. At MedEsthec Zurich, we strictly source officially registered Swiss authentic products from verified pharmaceutical supply chains:",
    ctaTitle: "Rely on Certified Swiss Medical Physician Expertise",
    ctaText: "Book your personal, non-binding consultation at our clinics in Zurich Seefeld or Altstetten.",
    book: "Book Appointment Online",
    badges: [
      "✓ Zurich Health Directorate Supervision",
      "✓ 100% Physician Performed (MedBG)",
      "✓ Swissmedic-Approved Products",
    ],
    head: ["Treatment", "Brand / Manufacturer", "Approval Status", "Safety Standard"],
    pillars: [
      { title: "Exclusively Licensed Physicians", text: "At MedEsthec, all injectable and advanced procedures (Hyaluronic fillers, PRP, Endolifting) are conducted exclusively by licensed Swiss medical doctors – never by non-physician staff or beauticians." },
      { title: "Cantonal Medical Practice License", text: "Our medical facility at Seefeldstrasse 187 in Zurich holds official cantonal operating and practice licenses issued by the Zurich Health Directorate under strict Swiss healthcare regulations." },
      { title: "100% Swissmedic-Certified Products", text: "We exclusively utilize clinically proven, original preparations from globally recognized pharmaceutical leaders (Galderma Restylane®, Merz Belotero®, Profhilo®). Complete batch traceability is guaranteed." },
      { title: "Clinical Sterility & Patient Safety", text: "Highest Swiss hygiene standards: Validated sterilization protocols, single-use sterile microcannulas, and certified PRP closed centrifugation systems guarantee complete protection." },
      { title: "Emergency Safety & Hylase Protocol", text: "Safety means immediate preparedness: Our clinic permanently maintains ready-to-use Hyaluronidase (Hylase) for instant enzymatic reversal in the rare event of filler complications." },
      { title: "Discreet Swiss Data Privacy (nDSG)", text: "Your personal privacy and photographic documentation are handled with strict discretion. We comply 100% with the Swiss Federal Data Protection Act (nDSG) and physician-patient confidentiality." },
    ],
  },
};

/* Same in both languages, in the order of the pillars */
const PILLAR_TAGS = [
  ["MedBG konform", "Praxisleitung: Dipl. Arzt A. Abuawad", "GLN 7601003391986"],
  ["Gesundheitsdirektion Zürich", "Kantonale Bewilligung", "Regelmässige Audits"],
  ["Swissmedic Zulassung", "Lückenlose Kühlkette", "Chargen-Nachweis"],
  ["Schweizer Hygieneplan", "CE-zertifizierte Kits", "Sterilräume"],
  ["Hylase sofort verfügbar", "Ärztliches Komplikationsmanagement", "Notfallbereitschaft"],
  ["Schweizer nDSG", "HIN-Mail gesichert", "Ärztliche Schweigepflicht"],
];

const PRODUCTS = [
  ["Hyaluronsäure-Filler", "Galderma (Restylane®) / Merz (Belotero®) / Allergan (Juvéderm®)", "Swissmedic & CE Klasse III", "Biokompatibel, resorbierbar, enzymatisch auflösbar"],
  ["Biostimulatoren", "IBSA (Profhilo®) / Merz Aesthetics (Radiesse®)", "Swissmedic & CE zertifiziert", "Kollagen- & Elastinneubildung, klinisch erprobt"],
  ["PRP Eigenbluttherapie", "RegenLab® Schweiz (Zertifizierte Vakuumröhrchen)", "Swiss Medical Device", "Geschlossenes steriles System ohne Fremdstoffe"],
];

export default function QualitaetZertifizierungPage() {
  const [lang, setLang] = useState<Lang>("de");

  const t = TEXT[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "MedEsthec Zürich – Ästhetische & Regenerative Medizin",
    "url": "https://www.med-esthec.ch/qualitaet-zertifizierung",
    "telephone": "+41 44 244 09 90",
    "email": "info@med-esthec.ch",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Seefeldstrasse 187",
      "addressLocality": "Zürich",
      "postalCode": "8008",
      "addressCountry": "CH"
    },
    "medicalSpecialty": [
      "Dermatology",
      "PlasticSurgery",
      "RegenerativeMedicine"
    ],
    "knowsAbout": [
      "Swissmedic zugelassene Originalpräparate",
      "Hyaluronsäure-Dermal-Filler",
      "PRP Eigenbluttherapie (Platelet-Rich Plasma)",
      "Medizinalberufegesetz (MedBG)",
      "Hyaluronidase Notfallmanagement"
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Kantonale Praxisbewilligung Kanton Zürich",
        "credentialCategory": "Government Medical Practice License",
        "recognizedBy": {
          "@type": "AdministrativeArea",
          "name": "Gesundheitsdirektion des Kantons Zürich (GD ZH)"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Approbierter praktischer Arzt (MedBG)",
        "credentialCategory": "Physician Medical License Switzerland",
        "recognizedBy": {
          "@type": "GovernmentOrganization",
          "name": "Bundesamt für Gesundheit (BAG) / MedBG"
        }
      }
    ]
  };

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": lang === "de" ? "Startseite" : "Home",
        "item": "https://www.med-esthec.ch/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": lang === "de" ? "Qualität & Zertifizierung" : "Quality & Certification",
        "item": "https://www.med-esthec.ch/qualitaet-zertifizierung"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />

      <NavBar lang={lang} setLang={setLang} />
      <main>
        <PageHero
          top={
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <Link href="/">{t.home}</Link> &gt; <span aria-current="page">{t.page}</span>
            </nav>
          }
          tag={t.tag}
          title={t.title}
        >
          <p>{t.lead}</p>
          <Tags items={t.badges} />
        </PageHero>

        <Wrap className={s.section}>
          <div className={`${s.cards} ${s.three}`}>
            {t.pillars.map((pillar, i) => (
              <Card key={i}>
                <span className={s.number}>0{i + 1}</span>
                <h2>{pillar.title}</h2>
                <p>{pillar.text}</p>
                <Tags items={PILLAR_TAGS[i]} />
              </Card>
            ))}
          </div>

          <h2 className={s.sectionTitle}>{t.products}</h2>
          <p className={s.intro}>{t.productsText}</p>
          <DataTable head={t.head} rows={PRODUCTS.map(([name, ...cells]) => [<strong key="name">{name}</strong>, ...cells])} />

          <div className={s.callout}>
            <Leaf className={s.calloutLeaf} />
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            <BookingButton>{t.book}</BookingButton>
          </div>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
