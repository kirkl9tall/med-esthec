"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

const ALL_TREATMENTS = [
  { slug: "beratung", name: "Ärztliche Beratung" },
  { slug: "hyaluron", name: "Hyaluron / Filler" },
  { slug: "botox", name: "Botox® Faltenbehandlung" },
  { slug: "endolifting", name: "Endolifting Laser" },
  { slug: "secretpro", name: "SecretPro RF & CO₂" },
  { slug: "sculptra", name: "Sculptra® Biostimulator" },
  { slug: "biorevitalisierung", name: "Biorevitalisierung / Skinbooster" },
  { slug: "mesotherapie", name: "Mesotherapie" },
  { slug: "prp", name: "PRP Eigenbluttherapie" },
  { slug: "lipolyse", name: "Lipolyse / Fett-weg-Spritze" },
  { slug: "ivdrip", name: "DR. FIDEM DRIPs" },
  { slug: "haarentfernung", name: "Laser-Haarentfernung" },
  { slug: "radiofrequenz", name: "Radiofrequenz SECTUM" },
  { slug: "zo-skinhealth", name: "ZO® Skin Health" },
  { slug: "hylase", name: "Hylase — Filler-Korrektur" },
];

export default function TreatmentPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const zones = [{"title": "Gesicht (Oberlippe / Kinn / Bartlinie)", "desc": "Präzise Beseitigung von Damenbart oder störenden Haaren an Kinn und Wangen ab CHF 80.–.", "price": "ab CHF 80.–"}, {"title": "Achseln (beidseits)", "desc": "Schnelle, dauerhafte Glätte ohne Rasurbrand und Stoppeln. Behandlungsdauer ca. 10 Minuten ab CHF 120.–.", "price": "CHF 120.–"}, {"title": "Bikinizone & Intimbereich (Hollywood)", "desc": "Hygienische, sanfte Haarentfernung mit maximaler Rücksichtnahme auf sensible Haut ab CHF 160.–.", "price": "ab CHF 160.–"}, {"title": "Beine (komplett) & Rücken", "desc": "Grosse Areale bei Damen und Herren schnell und gleichmässig behandeln. Ganze Beine ab CHF 400.–.", "price": "ab CHF 350.–"}];
  const steps = [{"title": "Haut- & Haaranalyse", "desc": "Bestimmung von Hauttyp, Haardichte und Farbstruktur zur exakten Kalibrierung der Laserparameter."}, {"title": "Vorbereitung & Schutzbrille", "desc": "Auftragen eines kühlenden Kontaktgels und Aufsetzen der medizinischen Laserschutzbrille."}, {"title": "Präzises Abfahren des Areals", "desc": "Gleichmässiges Abgleiten des gekühlten Laserkopfs über das Behandlungsfeld mit kontinuierlicher Kontaktkühlung."}, {"title": "Beruhigende Nachpflege", "desc": "Auftragen einer feuchtigkeitsspendenden, entzündungshemmenden Aloe-Vera-Pflege."}];
  const faqs = [{"q": "Wie viele Sitzungen sind für eine dauerhafte Haarentfernung nötig?", "a": "Da der Laser nur Haare in der aktiven Wachstumsphase (Anagenphase) dauerhaft zerstören kann, sind in der Regel 6 bis 8 Sitzungen im Abstand von 4 bis 8 Wochen erforderlich, um bis zu 95 % aller Haare dauerhaft zu entfernen."}, {"q": "Ist die Behandlung mit dem EpilMe Diodenlaser schmerzhaft?", "a": "Dank der integrierten Hochleistungs-Kontaktkühlung ist die Behandlung sehr schmerzarm. Die meisten Patienten spüren lediglich ein leichtes Prickeln oder kurze Wärmeimpulse."}, {"q": "Was muss ich vor der Laserbehandlung beachten?", "a": "Das Behandlungsareal sollte ca. 24 Stunden vor dem Termin gründlich rasiert werden. Mindestens 3 bis 4 Wochen vor der Behandlung sollten Sie auf Zupfen, Epilieren oder Waxing verzichten, damit die Haarwurzel intakt ist. Auch intensive Sonnenbäder und Solariumbesuche sollten vermieden werden."}, {"q": "Kommen die Haare nach einigen Jahren wieder zurück?", "a": "Haarfollikel, die durch den Diodenlaser zerstört wurden, können keine Haare mehr produzieren. Das Ergebnis ist dauerhaft. Gelegentlich können durch hormonelle Umstellungen (z.B. Schwangerschaft, Wechseljahre) neue, feine Härchen aktiviert werden, die mit einer einzelnen Refresher-Sitzung rasch entfernt werden."}, {"q": "Was kostet Laser-Haarentfernung bei MedEsthec?", "a": "Kleine Zonen wie die Oberlippe kosten ab CHF 80.–, Achseln CHF 120.–, Bikinizone ab CHF 160.– und ganze Beine CHF 400.– pro Sitzung. Bei Buchung eines 5er- oder 8er-Pakets profitieren Sie von attraktiven Paketpreisen."}];
  const sidebarInfo = [{"label": "Standort", "val": "Seefeldstrasse 187, 8008 Zürich"}, {"label": "Technologie", "val": "Medizinischer Diodenlaser EpilMe"}, {"label": "Dauer", "val": "15 bis 60 Minuten (arealabhängig)"}, {"label": "Sitzungen", "val": "6–8 im Abstand von 4–8 Wochen"}, {"label": "Preise", "val": "ab CHF 80.– pro Sitzung"}, {"label": "Schmerzen", "val": "Sehr gering (Kontaktkühlung)"}];
  const dos = ["Behandelte Hautareale mit milden, regenerierenden Feuchtigkeitscremes intensiv geschmeidig halten.", "Strikten Breitband-Sonnenschutz (SPF 50+) für mindestens 4 Wochen nach der Sitzung anwenden.", "Bei leichtem Hitzegefühl sanft mit kühlen, sauberen Kompressen oder Thermalwasserspray beruhigen.", "Viel Wasser trinken zur Beschleunigung der zellulären Regeneration und Kollagenbildung."];
  const donts = ["Keine direkten Sonnenbäder oder Solariumbesuche für mindestens 4 Wochen vor und nach der Sitzung.", "In den ersten 24 bis 48 Stunden kein Make-up auf gereizte Hautpartien auftragen.", "Keine aggressiven Peelings, Fruchtsäuren oder Retinoide für 7 bis 10 Tage verwenden.", "Mögliche feine Mikroschüppchen oder Krüstchen keinesfalls abkratzen oder reiben."];

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        :root{
          --beige:#f5f0e8;--beige2:#ede7db;--rose:#e8c4b8;--rosedark:#b87060;
          --sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--dark:#2a2a2a;
          --text:#444;--muted:#888;--border:#ddd6cc;
        }
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;line-height:1.7;}
        
        .hero-banner{background:var(--beige);padding:60px 80px 45px;border-bottom:1px solid var(--border);}
        .hero-wrap{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1.2fr 0.8fr;gap:60px;align-items:center;}
        .back-nav{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:0.1em;color:var(--muted);text-decoration:none;margin-bottom:20px;text-transform:uppercase;}
        .back-nav:hover{color:var(--rosedark);}
        .tagline{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);display:flex;align-items:center;gap:10px;margin-bottom:14px;font-weight:600;}
        .tagline::before{content:'';width:28px;height:1px;background:var(--rosedark);}
        .page-h1{font-family:var(--font-dm-serif),serif;font-size:clamp(30px,3.6vw,50px);color:var(--sage2);line-height:1.18;margin-bottom:18px;}
        .page-subtitle{font-size:16px;color:#555;line-height:1.75;margin-bottom:24px;}
        .hero-badges{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px;}
        .badge-pill{background:white;border:1px solid var(--border);padding:6px 14px;border-radius:20px;font-size:12px;color:var(--sage2);font-weight:500;}
        .hero-cta{display:flex;gap:14px;flex-wrap:wrap;}
        .btn-book{display:inline-block;padding:14px 28px;background:var(--sage);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:background 0.3s;}
        .btn-book:hover{background:var(--sage2);}
        .btn-call{display:inline-block;padding:13px 24px;border:1px solid var(--rosedark);color:var(--rosedark);text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:all 0.3s;}
        .btn-call:hover{background:var(--rosedark);color:white;}
        
        .hero-media{border-radius:4px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,0.08);position:relative;}
        .hero-media img{width:100%;height:380px;object-fit:cover;display:block;}
        .media-badge{position:absolute;bottom:16px;left:16px;background:rgba(255,255,255,0.94);padding:10px 16px;border-radius:4px;font-size:12px;color:var(--dark);backdrop-filter:blur(4px);border:1px solid var(--border);}
        
        .layout-grid{max-width:1280px;margin:0 auto;padding:70px 80px 100px;display:grid;grid-template-columns:1.4fr 0.8fr;gap:70px;}
        .main-article h2{font-family:var(--font-dm-serif),serif;font-size:26px;color:var(--sage2);margin:42px 0 16px;line-height:1.25;}
        .main-article h2:first-of-type{margin-top:0;}
        .lead-p{font-size:16px;line-height:1.9;color:#4a4a4a;margin-bottom:24px;}
        .prose-p{font-size:15px;line-height:1.85;color:#4a4a4a;margin-bottom:20px;}

        .zones-container{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .zone-item{background:white;padding:22px;border:1px solid var(--border);border-radius:4px;border-top:3px solid var(--rosedark);}
        .zone-item h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:8px;}
        .zone-desc{font-size:13px;color:#555;line-height:1.65;margin-bottom:12px;}
        .zone-fee{font-size:12px;font-weight:600;color:var(--rosedark);}

        .timeline-card{display:flex;gap:20px;background:white;border:1px solid var(--border);padding:20px;border-radius:4px;margin-bottom:14px;}
        .timeline-day{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--rosedark);min-width:40px;}
        .timeline-content h4{font-size:15px;color:var(--sage2);margin-bottom:4px;font-weight:600;}
        .timeline-content p{font-size:13px;color:#555;line-height:1.65;}

        .dos-donts{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:28px 0 36px;}
        .dos-box{background:#f1f7f1;border:1px solid #cce2cc;padding:22px;border-radius:4px;}
        .donts-box{background:#fdf2f0;border:1px solid #f4cfc8;padding:22px;border-radius:4px;}
        .box-title{font-size:13px;font-weight:600;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.08em;}
        .dos-box .box-title{color:var(--sage2);}
        .donts-box .box-title{color:#a24838;}
        .box-list{list-style:none;}
        .box-list li{font-size:13px;line-height:1.6;margin-bottom:8px;position:relative;padding-left:20px;}
        .dos-box li::before{content:'✓';position:absolute;left:0;color:var(--sage);font-weight:bold;}
        .donts-box li::before{content:'✕';position:absolute;left:0;color:#c04e3c;font-weight:bold;}

        .doc-profile-card{background:var(--beige);padding:28px;border-radius:4px;border:1px solid var(--border);margin:36px 0;display:flex;gap:24px;align-items:center;}
        .doc-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid white;flex-shrink:0;}
        .doc-name{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--sage2);margin-bottom:4px;}
        .doc-title-role{font-size:12px;letter-spacing:0.08em;color:var(--rosedark);text-transform:uppercase;font-weight:600;margin-bottom:8px;}
        .doc-text{font-size:13px;color:#555;line-height:1.65;}

        .faq-accordion{margin:32px 0;}
        .faq-card{background:white;border:1px solid var(--border);margin-bottom:10px;border-radius:3px;overflow:hidden;}
        .faq-head{width:100%;text-align:left;padding:18px 22px;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-dm-serif),serif;font-size:17px;color:var(--sage2);}
        .faq-sign{font-size:20px;color:var(--rosedark);transition:transform 0.2s;}
        .faq-answer{padding:0 22px 20px;font-size:14px;color:#555;line-height:1.8;}

        .sticky-side{position:sticky;top:90px;}
        .side-card{background:white;border:1px solid var(--border);padding:30px 26px;border-radius:4px;margin-bottom:26px;}
        .side-title{font-family:var(--font-dm-serif),serif;font-size:21px;color:var(--sage2);margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid var(--border);}
        .data-row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px dashed var(--border);font-size:13px;}
        .data-key{color:var(--muted);font-size:12px;text-transform:uppercase;}
        .data-val{font-weight:500;color:var(--dark);text-align:right;}
        .btn-side-book{display:block;width:100%;text-align:center;padding:15px;background:var(--rosedark);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:600;margin-top:24px;transition:background 0.3s;}
        .btn-side-book:hover{background:#9e5a4c;}
        .side-note{font-size:11px;color:var(--muted);text-align:center;margin-top:10px;}

        .loc-box{background:var(--beige);border:1px solid var(--border);padding:24px;border-radius:4px;margin-top:20px;}
        .loc-box h4{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:10px;}
        .loc-box p{font-size:13px;color:#555;line-height:1.6;margin-bottom:8px;}

        .crosslinks-sec{background:var(--beige);padding:70px 80px;border-top:1px solid var(--border);}
        .crosslinks-inner{max-width:1280px;margin:0 auto;}
        .treat-cards-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:28px;}
        .nav-card{background:white;padding:20px;text-decoration:none;color:inherit;border:1px solid var(--border);border-radius:4px;transition:all 0.2s;}
        .nav-card:hover{border-color:var(--rosedark);transform:translateY(-3px);}
        .nav-card-title{font-family:var(--font-dm-serif),serif;font-size:16px;color:var(--sage2);margin-bottom:6px;}
        .nav-card-arrow{font-size:12px;color:var(--rosedark);}

        @media(max-width:960px){
          .hero-banner{padding:40px 24px 30px;}
          .hero-wrap{grid-template-columns:1fr;gap:30px;}
          .hero-media img{height:280px;}
          .layout-grid{padding:45px 24px;grid-template-columns:1fr;gap:40px;}
          .sticky-side{position:static;}
          .zones-container{grid-template-columns:1fr;}
          .dos-donts{grid-template-columns:1fr;}
          .crosslinks-sec{padding:50px 24px;}
          .treat-cards-grid{grid-template-columns:repeat(2,1fr);}
        }
        @media(max-width:600px){
          .hero-banner{padding:30px 16px 20px;}
          .layout-grid{padding:35px 16px;}
          .page-h1{font-size:28px;}
          .treat-cards-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-wrap">
          <div>
            <Link href="/behandlungen" className="back-nav">
              ← Alle Behandlungen
            </Link>
            <div className="tagline">Dauerhafte Laser-Epilation</div>
            <h1 className="page-h1">Dauerhafte Laser-Haarentfernung in Zürich Seefeld</h1>
            <p className="page-subtitle">
              Seidenglatte Haut ohne ständiges Rasieren, Waxing oder eingewachsene Haare. Mit dem hochmodernen medizinischen Diodenlaser EpilMe (Neauvia) bietet MedEsthec an der Seefeldstrasse 187 sanfte, schmerzarme und dauerhafte Haarentfernung für alle Hauttypen.
            </p>
            <div className="hero-badges">
              <span className="badge-pill">✓ Schweizer Fachkompetenz (FMH)</span>
              <span className="badge-pill">✓ Evidenzbasierte Ästhetik</span>
              <span className="badge-pill">✓ Höchste Schweizer Sicherheitsstandards</span>
              <span className="badge-pill">✓ Zentrale Lage in Zürich Seefeld</span>
            </div>
            <div className="hero-cta">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-book">
                Online Termin buchen
              </a>
              <a href="tel:+41442440990" className="btn-call">
                044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-media">
            <img src="/laser_haarentfernung.jpg" alt="Dauerhafte Laser-Haarentfernung in Zürich Seefeld — MedEsthec Zürich" />
            <div className="media-badge">
              <strong>Dipl. Arzt Awad Abuawad</strong> · Seefeldstrasse 187, 8008 Zürich
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <div style={{ background: "var(--cream)" }}>
        <div className="layout-grid">
          <article className="main-article">
            <h2>Was zeichnet die Behandlung bei MedEsthec in Zürich aus?</h2>
            <p className="lead-p">
              Das regelmässige Entfernen lästiger Körperbehaarung durch Rasieren, Epilieren oder schmerzhaftes Waxing raubt viel Zeit und führt häufig zu juckenden Hautirritationen, Rasierpickeln und schmerzhaft eingewachsenen Haaren. Die moderne medizinische Laser-Haarentfernung setzt an der Wurzel des Problems an: Das hochenergetische Licht des Diodenlasers wird vom Melanin im Haarschaft absorbiert und in Wärme umgewandelt. Diese thermische Energie verödet die Haarwurzel und die Stammzellen des Follikels dauerhaft, ohne das umliegende Hautgewebe zu verletzen.
            </p>
            <p className="prose-p">
              In der Praxis MedEsthec in Zürich Seefeld setzen wir auf den medizinischen Hochleistungs-Diodenlaser EpilMe von Neauvia. Dank fortschrittlicher Kontaktkühlung an der Handstückspitze wird die Hautoberfläche während des gesamten Laserimpulses angenehm gekühlt, wodurch die Behandlung spürbar schmerzarm und selbst bei empfindlicher Haut hochkomfortabel ist. Unser Diodenlaser arbeitet mit optimierten Wellenlängen und eignet sich für alle Hauttypen (Fitzpatrick I bis VI) und nahezu alle Körperregionen.
            </p>

            <h2>Beliebte Behandlungsareale & Preise</h2>
            <p className="prose-p">
              Jeder Mensch besitzt eine einzigartige Anatomie und individuelle Wünsche. In unserer Praxis an der Seefeldstrasse 187 stimmen wir jede Behandlung exakt auf Ihr Profil ab:
            </p>

            <div className="zones-container">
              {zones.map((z: any, idx: number) => (
                <div className="zone-item" key={idx}>
                  <h3>{z.title}</h3>
                  <p className="zone-desc">{z.desc}</p>
                  <div className="zone-fee">{z.price}</div>
                </div>
              ))}
            </div>

            <h2>Ablauf der Laserbehandlung bei MedEsthec</h2>
            <p className="prose-p">
              Transparenz, Sicherheit und Komfort stehen bei MedEsthec im Mittelpunkt. Ihr Behandlungspfad ist klar strukturiert:
            </p>

            <div style={{ margin: "24px 0 36px" }}>
              {steps.map((st: any, idx: number) => (
                <div className="timeline-card" key={idx}>
                  <div className="timeline-day">0{idx + 1}</div>
                  <div className="timeline-content">
                    <h4>{st.title}</h4>
                    <p>{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2>Vorbereitung & Verhaltensregeln nach der Behandlung</h2>
            <p className="prose-p">
              Für ein optimales, langanhaltendes Behandlungsergebnis und eine rasche, komplikationsfreie Regeneration bitten wir Sie, folgende ärztliche Verhaltensregeln zu beachten:
            </p>

            <div className="dos-donts">
              <div className="dos-box">
                <div className="box-title">Empfohlen (Do's)</div>
                <ul className="box-list">
                  {dos.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="donts-box">
                <div className="box-title">Zu vermeiden (Don'ts)</div>
                <ul className="box-list">
                  {donts.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Doctor Card */}
            <div className="doc-profile-card">
              <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad" className="doc-avatar" />
              <div>
                <div className="doc-name">Dipl. Arzt Awad Abuawad</div>
                <div className="doc-title-role">Praxisleiter & Facharzt für Allgemeine Innere Medizin FMH</div>
                <p className="doc-text">
                  «In der ästhetischen Medizin geht es nicht um künstliche Veränderungen, sondern darum, Ihre natürliche Frische und Harmonie zu betonen. Mit fundiertem medizinischen Wissen und feinsten Techniken erzielen wir Ergebnisse, die erholt und authentisch wirken.»
                </p>
              </div>
            </div>

            {/* FAQ Section */}
            <h2>Häufig gestellte Fragen (FAQ)</h2>
            <div className="faq-accordion">
              {faqs.map((faq: any, idx: number) => (
                <div className="faq-card" key={idx}>
                  <button
                    className="faq-head"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-sign" style={{ transform: openFaq === idx ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                  </button>
                  {openFaq === idx && (
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside>
            <div className="sticky-side">
              <div className="side-card">
                <div className="side-title">Behandlungsfakten</div>
                {sidebarInfo.map((item: any, idx: number) => (
                  <div className="data-row" key={idx}>
                    <span className="data-key">{item.label}</span>
                    <span className="data-val">{item.val}</span>
                  </div>
                ))}
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-side-book">
                  Termin online vereinbaren
                </a>
                <div className="side-note">Diskrete, persönliche Behandlung</div>
              </div>

              <div className="loc-box">
                <h4>Standort Zürich Seefeld</h4>
                <p><strong>MedEsthec Zürich</strong></p>
                <p>Seefeldstrasse 187<br />8008 Zürich (Kreis 8)</p>
                <p style={{ marginTop: "10px" }}>
                  <strong>ÖV:</strong> Tram 2 & 4 bis Fröhlichstrasse / Wildbach<br />
                  <strong>S-Bahn:</strong> Bahnhof Tiefenbrunnen (3 Min. Fussweg)<br />
                  <strong>Parkplätze:</strong> Weisse Zone direkt in der Seefeldstrasse
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Crosslinks Section */}
      <section className="crosslinks-sec">
        <div className="crosslinks-inner">
          <div className="tagline">Ganzheitliche Ästhetik</div>
          <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", color: "var(--sage2)" }}>
            Weitere Behandlungen bei MedEsthec
          </h3>
          <div className="treat-cards-grid">
            {ALL_TREATMENTS.filter((t) => t.slug !== "haarentfernung").slice(0, 4).map((t, idx) => (
              <Link href={`/behandlungen/${t.slug}`} key={idx} className="nav-card">
                <div className="nav-card-title">{t.name}</div>
                <div className="nav-card-arrow">Mehr erfahren →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
