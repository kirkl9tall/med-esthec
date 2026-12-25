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

  const zones = [{"title": "Ganzheitliche Gesichtsanalyse", "desc": "Prüfung von Mimikdynamik, Muskelzügen, Symmetrien und altersbedingten Volumenverlusten an Schläfen, Wangen und Jawline.", "price": "CHF 100.–"}, {"title": "Dermatologische Hautstrukturanalyse", "desc": "Beurteilung von Hautelastizität, Feuchtigkeitsgehalt, Porentiefe, Sonnenschäden und Fältchenbildung.", "price": "Inklusive"}, {"title": "Individueller Behandlungsplan", "desc": "Schrittweise Priorisierung sinnvoller Therapien (z.B. Kombination aus Botox, Skinboostern und Laser) mit Zeit- und Kostenrahmen.", "price": "Inklusive"}, {"title": "Aufklärung über Risiken & Nachsorge", "desc": "Detaillierte medizinische Information über Behandlungsablauf, Verhaltensempfehlungen und realistische Heilungsverläufe.", "price": "Inklusive"}];
  const steps = [{"title": "Anamnese & Wunschaufnahme", "desc": "Erfassung Ihrer medizinischen Vorgeschichte, Allergien und Ihrer persönlichen ästhetischen Zielvorstellungen."}, {"title": "Ärztliche Untersuchung", "desc": "Detaillierte manuelle und visuelle Befundung der Gesichts- und Hautpartien in Ruhe und in Bewegung."}, {"title": "Therapiekonzept & Methodenvergleich", "desc": "Vergleich verschiedener Behandlungsoptionen (z.B. Filler vs. Biostimulatoren vs. Laserstraffung)."}, {"title": "Transparenter Kostenvoranschlag", "desc": "Klare Kostenübersicht in Schweizer Franken und Vereinbarung eines Wunschtermins ohne Hektik."}];
  const faqs = [{"q": "Wie viel kostet das Beratungsgespräch bei MedEsthec?", "a": "Die Erstberatung kostet CHF 100.–. Wenn Sie innerhalb von 30 Tagen eine Behandlung buchen, wird dieser Betrag vollständig auf Ihre Behandlungskosten angerechnet, sodass die Beratung für Sie de facto kostenlos ist."}, {"q": "Wie lange dauert der Beratungstermin?", "a": "Wir reservieren in der Regel 30 bis 45 Minuten für Sie, damit genügend Zeit bleibt, um alle Ihre Fragen in Ruhe und ohne Zeitdruck zu beantworten."}, {"q": "Kann eine Behandlung direkt im Anschluss an die Beratung durchgeführt werden?", "a": "Ja, bei Behandlungen wie Botox, Mesotherapie oder kleineren Hyaluron-Arealen ist eine direkte Durchführung nach der Beratung häufig möglich. Bitte erwähnen Sie diesen Wunsch bei der Terminbuchung."}, {"q": "Wer führt die Beratung durch?", "a": "Alle Beratungsgespräche werden persönlich von Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH, Spezialisierung auf ästhetische Medizin) geleitet."}, {"q": "Muss ich mich am Tag der Beratung direkt entscheiden?", "a": "Nein, keineswegs. Wir legen grossen Wert auf Bedenkzeit. Sie erhalten Ihren Behandlungsplan und können in aller Ruhe zu Hause entscheiden."}];
  const sidebarInfo = [{"label": "Standort", "val": "Seefeldstrasse 187, 8008 Zürich"}, {"label": "Arzt", "val": "Dipl. Arzt Awad Abuawad"}, {"label": "Dauer", "val": "ca. 30–45 Minuten"}, {"label": "Kosten", "val": "CHF 100.– (wird angerechnet)"}, {"label": "Gültigkeit Anrechnung", "val": "30 Tage ab Beratung"}, {"label": "Buchung", "val": "Online oder telefonisch"}];
  const dos = ["Konsequente tägliche Einhaltung der empfohlenen Pflegeschritte (Reinigen, Peelen, Pflegen).", "Morgens als letzten Pflegeschritt immer Breitband-Sonnenschutz (SPF 50+) auftragen.", "Notieren Sie vor Ihrem Termin alle aktuellen Hautpflegeprodukte und Ihre ästhetischen Wünsche.", "Geduld bewahren: Die biologische Zellerneuerung und Gewebsregeneration benötigt ca. 6 bis 8 Wochen."];
  const donts = ["Medizinische Wirkstoffe (z.B. hochdosiertes Retinol) nicht unkontrolliert mit aggressiven Fremdmarken mischen.", "Vorübergehende Hautreaktionen (leichte Schuppung) nicht als Allergie missverstehen, sondern Rücksprache halten.", "Niemals auf Sonnenschutz verzichten, besonders während aktiver Zellerneuerungskuren.", "Keine voreiligen Behandlungsentscheidungen ohne vorherige fundierte ärztliche Aufklärung treffen."];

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
            <div className="tagline">Ärztliche Diagnostik & Planung</div>
            <h1 className="page-h1">Ärztliche Beratung für Ästhetische Medizin in Zürich</h1>
            <p className="page-subtitle">
              Ausführliche Gesichtsanalyse, computergestützte Hautbefundung und die Entwicklung eines individuellen, evidenzbasierten Behandlungsplans an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad nimmt sich Zeit für Ihre Wünsche und Fragen.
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
            <img src="/beratung.webp" alt="Ärztliche Beratung für Ästhetische Medizin in Zürich — MedEsthec Zürich" />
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
              Der Schlüssel zu jedem herausragenden, natürlichen ästhetischen Ergebnis liegt in einer fundierten medizinischen Diagnostik. In der Praxis MedEsthec in Zürich Seefeld beginnt jede Behandlung mit einem persönlichen, vertraulichen Beratungsgespräch bei unserem Praxisleiter Dipl. Arzt Awad Abuawad. Wir hören Ihnen aufmerksam zu, analysieren Ihre Anliegen und prüfen gemeinsam, welche minimal-invasiven Verfahren am besten zu Ihren Vorstellungen und Ihrem Lebensstil passen.
            </p>
            <p className="prose-p">
              Viele Patientinnen und Patienten kommen mit konkreten Fragen zu uns: Eignet sich Botox oder Hyaluron besser für meine Fältchen? Kann ein Endolifting mein Doppelkinn straffen, ohne dass ich mich unters Messer legen muss? Wie viele Sitzungen Lipolyse benötige ich für ein harmonisches Profil? In der Beratung klären wir diese Fragen offen, transparent und ohne Verkaufsdruck auf. Sollten Sie sich innerhalb von 30 Tagen für eine Behandlung entscheiden, wird die Beratungsgebühr von CHF 100.– zu 100 % angerechnet.
            </p>

            <h2>Bestandteile des ärztlichen Beratungsgesprächs</h2>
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

            <h2>Ablauf Ihres Beratungstermins in Zürich Seefeld</h2>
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
            {ALL_TREATMENTS.filter((t) => t.slug !== "beratung").slice(0, 4).map((t, idx) => (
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
