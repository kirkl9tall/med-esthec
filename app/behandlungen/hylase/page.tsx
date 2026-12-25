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

  const zones = [{"title": "Korrektur von Schlauchbootlippen", "desc": "Auflösung von überschüssigem Hyaluron, Wülsten über dem Lippenrand und Knötchen ab CHF 200.–.", "price": "ab CHF 200.–"}, {"title": "Behandlung des Tyndall-Effekts", "desc": "Entfernung von bläulich schimmerndem, zu oberflächlich injiziertem Filler an der Tränenfurche ab CHF 250.–.", "price": "ab CHF 250.–"}, {"title": "Korrektur von Asymmetrien", "desc": "Präzises Angleichen ungleichmässiger Wangen- oder Jawline-Filler ab CHF 250.–.", "price": "ab CHF 250.–"}, {"title": "Medizinisches Notfallmanagement", "desc": "Sofortige Injektion bei Durchblutungsstörungen oder Gefässverschlüssen durch Fremdinjektionen.", "price": "Notfall"}];
  const steps = [{"title": "Befundung & Allergietest", "desc": "Genaue Palpation des Knötchens oder Areals sowie ein kleiner Allergietest am Unterarm."}, {"title": "Exakte Dosierungsberechnung", "desc": "Bestimmung der minimal nötigen Enzymeinheiten (IU), um gezielt nur den Filler abzubauen."}, {"title": "Punktgenaue Injektion", "desc": "Injektion der Hyaluronidase direkt in das störende Hyaluron-Depot mit feinsten Nadeln."}, {"title": "Kontrolle & Neumodellage", "desc": "Kontrolltermin nach 7 Tagen; eine Neuunterspritzung ist nach 14 Tagen problemlos möglich."}];
  const faqs = [{"q": "Wie schnell wirkt Hylase?", "a": "Hyaluronidase beginnt unmittelbar nach der Injektion mit dem Abbau der Hyaluronsäure. Erste Erweichungen spürt man nach wenigen Stunden; der vollständige Abbauprozess ist nach ca. 24 bis 48 Stunden abgeschlossen."}, {"q": "Baut Hylase auch mein körpereigenes Hyaluron ab?", "a": "Hylase spaltet vorrangig das künstlich eingebrachte, konzentrierte Hyaluron-Gel. Sollten geringe Mengen körpereigenen Hyalurons mit abgebaut werden, bildet der Körper diesen natürlichen Stoff innerhalb von wenigen Tagen vollständig wieder nach."}, {"q": "Was kostet eine Hylase-Behandlung in Zürich?", "a": "Die Kosten beginnen ab CHF 200.– für kleinere Zonen wie Lippenknoten. Bei grösseren Arealen oder komplexen Korrekturen von Fremdbehandlungen liegt der Preis meist bei CHF 250.– bis CHF 350.–."}, {"q": "Wann kann ich nach Hylase wieder neue Lippen spritzen lassen?", "a": "Wir empfehlen eine Wartezeit von mindestens 10 bis 14 Tagen, damit das Gewebe vollständig zur Ruhe kommt und keine Restenzyme mehr aktiv sind. Danach kann ein sauberer, ästhetischer Neuaufbau erfolgen."}, {"q": "Ist ein Allergietest vor Hylase zwingend erforderlich?", "a": "Da Hyaluronidase ein tierisches oder rekombinantes Enzym ist, führen wir vor der Erstanwendung routinemässig einen kleinen Hauttest durch, um Überempfindlichkeiten sicher auszuschliessen."}];
  const sidebarInfo = [{"label": "Standort", "val": "Seefeldstrasse 187, 8008 Zürich"}, {"label": "Arzt", "val": "Dipl. Arzt Awad Abuawad"}, {"label": "Wirkstoff", "val": "Hyaluronidase (Hylase)"}, {"label": "Wirkungseintritt", "val": "Sofort (Endstand nach 24–48h)"}, {"label": "Preise", "val": "ab CHF 200.–"}, {"label": "Neuaufbau möglich", "val": "nach 10–14 Tagen"}];
  const dos = ["Injektionsareale in den ersten Stunden vorsichtig mit einem sauberen Tuch kühlen, um Schwellungen zu minimieren.", "Ausreichend stilles Wasser trinken (unterstützt die Feuchtigkeitsbindung von Hyaluron und den Lymphabfluss).", "Am Behandlungstag aufrechte Kopfhaltung bewahren und sanft auf dem Rücken schlafen.", "Täglich konsequenten medizinischen Sonnenschutz (SPF 50+) auftragen, um Pigmentierungen an Einstichstellen zu verhindern."];
  const donts = ["48 Stunden kein schweisstreibender Sport, keine Sauna, kein Solarium oder Dampfbad.", "Die behandelten Areale in den ersten 24 Stunden nicht massieren, drücken oder reiben.", "24 Stunden vor und nach der Injektion auf Alkohol und blutverdünnende Schmerzmittel (z.B. Aspirin) verzichten.", "Keine invasiven kosmetischen Gesichtsbehandlungen oder Massagen in den ersten 14 Tagen nach der Injektion."];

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
            <div className="tagline">Filler-Korrektur & Notfallmanagement</div>
            <h1 className="page-h1">Hylase (Hyaluronidase) — Filler-Korrektur in Zürich Seefeld</h1>
            <p className="page-subtitle">
              Sichere und schnelle Auflösung unvollkommener, asymmetrischer oder überkorrigierter Hyaluronsäure-Filler mit dem Enzym Hyaluronidase an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad korrigiert Fremdbehandlungen mit höchster Expertise.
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
            <img src="/hylase.jpg" alt="Hylase (Hyaluronidase) — Filler-Korrektur in Zürich Seefeld — MedEsthec Zürich" />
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
              Die steigende Beliebtheit von Hyaluronsäure-Unterspritzungen führt leider auch zu einer Zunahme unbefriedigender Ergebnisse: knötchenartige Verhärtungen, sichtbare Wülste, Asymmetrien an den Lippen, der gefürchtete Tyndall-Effekt (bläuliches Durchschimmern oberflächlich platzierter Filler) oder ein unnatürlich aufgedunsenes Gesicht ('Pillow Face'). In seltenen Fällen kann es bei fehlerhafter Injektionstechnik sogar zu Gefässkompressionen kommen, die sofortiges medizinisches Handeln erfordern.
            </p>
            <p className="prose-p">
              In unserer Zürcher Fachpraxis MedEsthec bieten wir mit **Hylase (Hyaluronidase)** ein hochwirksames Gegenmittel. Hyaluronidase ist ein natürliches Enzym, das die Vernetzung von Hyaluronsäure gezielt spaltet und den Filler innerhalb von 24 bis 48 Stunden vollständig auflöst. Praxisleiter Dipl. Arzt Awad Abuawad dosiert das Enzym mikrofein, sodass entweder das gesamte Fremdmaterial oder nur störende Teilbereiche schonend entfernt werden können.
            </p>

            <h2>Indikationen für den Einsatz von Hylase</h2>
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

            <h2>Ablauf der Hylase-Behandlung bei MedEsthec</h2>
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
            {ALL_TREATMENTS.filter((t) => t.slug !== "hylase").slice(0, 4).map((t, idx) => (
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
