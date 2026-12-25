"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function QualitaetZertifizierungPage() {
  const [lang, setLang] = useState<Lang>("de");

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
      "Botulinumtoxin Typ A (Botox)",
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

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --beige: #f5f0e8; --beige2: #ede7db; --rose: #e8c4b8; --rose2: #d4a090;
          --rosedark: #b87060; --sage: #4a5e4a; --sage2: #3a4e3a;
          --cream: #faf8f4; --dark: #2a2a2a; --text: #444; --muted: #888;
          --white: #ffffff; --border: #ddd6cc;
        }
        body { font-family: var(--font-dm-sans), sans-serif; color: var(--text); background: var(--cream); font-weight: 300; line-height: 1.7; }
        
        .page-hero { background: var(--beige); padding: 70px 80px 50px; border-bottom: 1px solid var(--border); }
        .page-hero-inner { max-width: 1100px; margin: 0 auto; }
        .breadcrumb-nav { font-size: 12px; margin-bottom: 16px; color: var(--muted); }
        .breadcrumb-nav a { color: var(--rosedark); text-decoration: none; }
        .breadcrumb-nav a:hover { text-decoration: underline; }
        .sec-tag { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--rosedark); margin-bottom: 14px; display: flex; align-items: center; gap: 10px; font-weight: 600; }
        .sec-tag::before { content: ''; width: 28px; height: 1px; background: var(--rosedark); }
        h1 { font-family: var(--font-dm-serif), serif; font-size: clamp(32px, 3.8vw, 54px); color: var(--sage2); font-weight: 400; line-height: 1.15; margin-bottom: 18px; }
        .hero-lead { font-size: 16px; color: #555; max-width: 820px; line-height: 1.75; }

        .trust-banner { background: white; border: 1px solid var(--border); border-left: 4px solid var(--sage); padding: 24px 30px; border-radius: 4px; margin-top: 32px; display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between; }
        .trust-badge-group { display: flex; gap: 28px; flex-wrap: wrap; align-items: center; }
        .trust-badge { display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; color: var(--sage2); }
        .trust-badge-icon { width: 32px; height: 32px; border-radius: 50%; background: #eef3ee; display: flex; align-items: center; justify-content: center; color: var(--sage); font-size: 15px; }

        .content { max-width: 1100px; margin: 0 auto; padding: 70px 80px 100px; }
        
        .pillars-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; margin-bottom: 60px; }
        .pillar-card { background: white; border: 1px solid var(--border); border-radius: 4px; padding: 32px; transition: transform 0.2s, box-shadow 0.2s; position: relative; }
        .pillar-card:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
        .pillar-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--rosedark); border-radius: 4px 4px 0 0; }
        .pillar-num { font-family: var(--font-dm-serif), serif; font-size: 28px; color: var(--rose2); margin-bottom: 12px; }
        .pillar-title { font-family: var(--font-dm-serif), serif; font-size: 21px; color: var(--sage2); margin-bottom: 12px; line-height: 1.3; }
        .pillar-desc { font-size: 14px; color: #555; line-height: 1.75; margin-bottom: 16px; }
        .pillar-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .pillar-tag { font-size: 11px; padding: 4px 10px; background: var(--beige); color: var(--sage2); border-radius: 2px; font-weight: 500; }

        .deep-section { background: white; border: 1px solid var(--border); border-radius: 4px; padding: 42px; margin-bottom: 40px; }
        .deep-title { font-family: var(--font-dm-serif), serif; font-size: 26px; color: var(--sage2); margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
        .deep-p { font-size: 15px; color: #555; line-height: 1.8; margin-bottom: 16px; }

        .product-safety-table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
        .product-safety-table th { background: var(--beige); text-align: left; padding: 12px 16px; color: var(--sage2); font-weight: 600; border-bottom: 1px solid var(--border); }
        .product-safety-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); color: #555; }
        .status-pill { display: inline-block; padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; background: #e8f5e9; color: #2e7d32; }

        .cta-box { background: var(--sage2); color: white; border-radius: 4px; padding: 48px; text-align: center; margin-top: 50px; }
        .cta-box h3 { font-family: var(--font-dm-serif), serif; font-size: 30px; margin-bottom: 14px; font-weight: 400; }
        .cta-box p { font-size: 15px; color: rgba(255,255,255,0.8); max-width: 600px; margin: 0 auto 26px; line-height: 1.7; }
        .cta-btn { display: inline-block; padding: 14px 34px; background: var(--rosedark); color: white; text-decoration: none; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; border-radius: 2px; font-weight: 600; transition: background 0.3s; }
        .cta-btn:hover { background: #9e5a4c; }

        @media (max-width: 860px) {
          .page-hero, .content { padding: 40px 24px; }
          .pillars-grid { grid-template-columns: 1fr; }
          .deep-section { padding: 26px 20px; }
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <header className="page-hero">
        <div className="page-hero-inner">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">{lang === "de" ? "Startseite" : "Home"}</Link> &gt; <span>{lang === "de" ? "Qualität & Zertifizierung" : "Quality & Certification"}</span>
          </nav>
          <div className="sec-tag">
            {lang === "de" ? "Offizielle Schweizer Qualitätsstandards" : "Official Swiss Quality Standards"}
          </div>
          <h1>
            {lang === "de"
              ? "Qualität, Bewilligungen & Zertifizierung"
              : "Quality, Licenses & Certification"}
          </h1>
          <p className="hero-lead">
            {lang === "de"
              ? "In der ästhetischen Medizin stehen Ihre Sicherheit, natürliche Ergebnisse und höchste medizinische Ethik an erster Stelle. MedEsthec Zürich vereint approbierte ärztliche Fachkompetenz, kantonale Bewilligung und 100% Swissmedic-zugelassene Originalpräparate."
              : "In aesthetic medicine, your safety, natural results, and uncompromising medical ethics come first. MedEsthec Zurich combines licensed physician expertise, cantonal authorization, and 100% Swissmedic-approved authentic preparations."}
          </p>

          <div className="trust-banner">
            <div className="trust-badge-group">
              <div className="trust-badge">
                <span className="trust-badge-icon">✓</span>
                <span>{lang === "de" ? "Gesundheitsdirektion Zürich Aufsicht" : "Zurich Health Directorate Supervision"}</span>
              </div>
              <div className="trust-badge">
                <span className="trust-badge-icon">✓</span>
                <span>{lang === "de" ? "100% Ärztliche Durchführung (MedBG)" : "100% Physician Performed (MedBG)"}</span>
              </div>
              <div className="trust-badge">
                <span className="trust-badge-icon">✓</span>
                <span>{lang === "de" ? "Swissmedic-zugelassene Originale" : "Swissmedic-Approved Products"}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <div className="pillars-grid">
          {/* Säule 1 */}
          <div className="pillar-card">
            <div className="pillar-num">01</div>
            <h2 className="pillar-title">
              {lang === "de" ? "Ausschliesslich approbierte Ärzte" : "Exclusively Licensed Physicians"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Bei MedEsthec werden sämtliche Injektions- und Hightech-Behandlungen (Botox, Hyaluron, PRP, Endolifting) ausschliesslich von qualifizierten, in der Schweiz approbierten Ärzten durchgeführt – niemals von Assistenzpersonal oder Kosmetikerinnen."
                : "At MedEsthec, all injectable and advanced procedures (Botox, Hyaluronic fillers, PRP, Endolifting) are conducted exclusively by licensed Swiss medical doctors – never by non-physician staff or beauticians."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">MedBG konform</span>
              <span className="pillar-tag">Praxisleitung: Dipl. Arzt A. Abuawad</span>
              <span className="pillar-tag">GLN 7601003391986</span>
            </div>
          </div>

          {/* Säule 2 */}
          <div className="pillar-card">
            <div className="pillar-num">02</div>
            <h2 className="pillar-title">
              {lang === "de" ? "Kantonale Praxisbewilligung ZH" : "Cantonal Medical Practice License"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Unser Praxisstandort an der Seefeldstrasse 187 in Zürich besitzt die offizielle kantonale Praxis- und Berufsausübungsbewilligung der Gesundheitsdirektion des Kantons Zürich gemäss den strengen Anforderungen des kantonalen Gesundheitsgesetzes."
                : "Our medical facility at Seefeldstrasse 187 in Zurich holds official cantonal operating and practice licenses issued by the Zurich Health Directorate under strict Swiss healthcare regulations."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">Gesundheitsdirektion Zürich</span>
              <span className="pillar-tag">Kantonale Bewilligung</span>
              <span className="pillar-tag">Regelmässige Audits</span>
            </div>
          </div>

          {/* Säule 3 */}
          <div className="pillar-card">
            <div className="pillar-num">03</div>
            <h2 className="pillar-title">
              {lang === "de" ? "100% Swissmedic Originalpräparate" : "100% Swissmedic-Certified Products"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Wir verwenden ausschliesslich klinisch geprüfte Originalpräparate weltweit führender Pharmahersteller (Allergan Botox®, Galderma Restylane®, Merz Belotero®, Profhilo®). Jede Ampulle verfügt über eine transparente Chargen-Rückverfolgbarkeit."
                : "We exclusively utilize clinically proven, original preparations from globally recognized pharmaceutical leaders (Allergan Botox®, Galderma Restylane®, Merz Belotero®, Profhilo®). Complete batch traceability is guaranteed."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">Swissmedic Zulassung</span>
              <span className="pillar-tag">Lückenlose Kühlkette</span>
              <span className="pillar-tag">Chargen-Nachweis</span>
            </div>
          </div>

          {/* Säule 4 */}
          <div className="pillar-card">
            <div className="pillar-num">04</div>
            <h2 className="pillar-title">
              {lang === "de" ? "Klinische Hygiene & Sterilisation" : "Clinical Sterility & Patient Safety"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Höchste Schweizer Hygienestandards: Validierte Sterilisationsprozesse, sterile Einmalkanülen, antiseptische OP-Präparation und zertifizierte PRP-Zentrifugationssysteme garantieren maximalen Schutz vor Infektionen."
                : "Highest Swiss hygiene standards: Validated sterilization protocols, single-use sterile microcannulas, and certified PRP closed centrifugation systems guarantee complete protection."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">Schweizer Hygieneplan</span>
              <span className="pillar-tag">CE-zertifizierte Kits</span>
              <span className="pillar-tag">Sterilräume</span>
            </div>
          </div>

          {/* Säule 5 */}
          <div className="pillar-card">
            <div className="pillar-num">05</div>
            <h2 className="pillar-title">
              {lang === "de" ? "Hyaluronidase & Notfallprotokoll" : "Emergency Safety & Hylase Protocol"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Sicherheit bedeutet Vorbereitung: Unsere Praxis verfügt permanent über vorrätige Hyaluronidase (Hylase) zur sofortigen enzymatischen Auflösung von Hyaluronsäure im seltenen Fall von unerwünschten Reaktionen oder vaskulären Komplikationen."
                : "Safety means immediate preparedness: Our clinic permanently maintains ready-to-use Hyaluronidase (Hylase) for instant enzymatic reversal in the rare event of filler complications."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">Hylase sofort verfügbar</span>
              <span className="pillar-tag">Ärztliches Komplikationsmanagement</span>
              <span className="pillar-tag">Notfallbereitschaft</span>
            </div>
          </div>

          {/* Säule 6 */}
          <div className="pillar-card">
            <div className="pillar-num">06</div>
            <h2 className="pillar-title">
              {lang === "de" ? "Diskreter Schweizer Datenschutz" : "Discreet Swiss Data Privacy (nDSG)"}
            </h2>
            <p className="pillar-desc">
              {lang === "de"
                ? "Ihre Privatsphäre und Fotodokumentation sind ein sensibles Gut. Wir erfüllen das neue Schweizer Datenschutzgesetz (nDSG) zu 100%, nutzen sichere Schweizer Server und unterliegen der strikten ärztlichen Schweigepflicht."
                : "Your personal privacy and photographic documentation are handled with strict discretion. We comply 100% with the Swiss Federal Data Protection Act (nDSG) and physician-patient confidentiality."}
            </p>
            <div className="pillar-tags">
              <span className="pillar-tag">Schweizer nDSG</span>
              <span className="pillar-tag">HIN-Mail gesichert</span>
              <span className="pillar-tag">Ärztliche Schweigepflicht</span>
            </div>
          </div>
        </div>

        {/* Deep Section: Produkt-Transparenz */}
        <div className="deep-section">
          <h2 className="deep-title">
            {lang === "de" ? "Transparenz der verwendeten Original-Wirkstoffe" : "Transparency of Used Authentic Active Ingredients"}
          </h2>
          <p className="deep-p">
            {lang === "de"
              ? "Im Schweizer Markt für ästhetische Medizin existieren grosse Qualitätsunterschiede. Bei MedEsthec Zürich verwenden wir ausschliesslich behördlich registrierte Schweizer Originalware aus gesicherter pharmazeutischer Herkunft:"
              : "Quality standards vary across aesthetic practices. At MedEsthec Zurich, we strictly source officially registered Swiss authentic products from verified pharmaceutical supply chains:"}
          </p>

          <table className="product-safety-table">
            <thead>
              <tr>
                <th>{lang === "de" ? "Behandlung" : "Treatment"}</th>
                <th>{lang === "de" ? "Verwendeter Markenhersteller" : "Brand / Manufacturer"}</th>
                <th>{lang === "de" ? "Zulassungsstatus" : "Approval Status"}</th>
                <th>{lang === "de" ? "Sicherheitsstandard" : "Safety Standard"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Botulinumtoxin Typ A</strong></td>
                <td>Allergan Aesthetics (Botox® / Vistabel®) / Merz (Bocouture®)</td>
                <td><span className="status-pill">Swissmedic registriert</span></td>
                <td>Lückenlose Kühlkette (2–8°C), Originalversiegelung</td>
              </tr>
              <tr>
                <td><strong>Hyaluronsäure-Filler</strong></td>
                <td>Galderma (Restylane®) / Merz (Belotero®) / Allergan (Juvéderm®)</td>
                <td><span className="status-pill">Swissmedic & CE Klasse III</span></td>
                <td>Biokompatibel, resorbierbar, enzymatisch auflösbar</td>
              </tr>
              <tr>
                <td><strong>Biostimulatoren</strong></td>
                <td>IBSA (Profhilo®) / Merz Aesthetics (Radiesse®)</td>
                <td><span className="status-pill">Swissmedic & CE zertifiziert</span></td>
                <td>Kollagen- & Elastinneubildung, klinisch erprobt</td>
              </tr>
              <tr>
                <td><strong>PRP Eigenbluttherapie</strong></td>
                <td>RegenLab® Schweiz (Zertifizierte Vakuumröhrchen)</td>
                <td><span className="status-pill">Swiss Medical Device</span></td>
                <td>Geschlossenes steriles System ohne Fremdstoffe</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* CTA Box */}
        <div className="cta-box">
          <h3>
            {lang === "de"
              ? "Vertrauen Sie auf zertifizierte Schweizer Ärztekompetenz"
              : "Rely on Certified Swiss Medical Physician Expertise"}
          </h3>
          <p>
            {lang === "de"
              ? "Vereinbaren Sie ein persönliches, unverbindliches Beratungsgespräch an unserem Standort in Zürich Seefeld oder Altstetten."
              : "Book your personal, non-binding consultation at our clinics in Zurich Seefeld or Altstetten."}
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="cta-btn">
            {lang === "de" ? "Jetzt Termin vereinbaren" : "Book Appointment Online"}
          </a>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
