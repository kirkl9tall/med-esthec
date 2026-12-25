"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function FaltenbehandlungZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Welche Methode ist für meine Falten die beste: Botox oder Hyaluron?",
      a: "Das hängt von der Art der Falte ab: Mimische Falten (Zornesfalte, Stirnfalten, Krähenfüsse) entstehen durch ständige Muskelkontraktion und werden idealerweise mit Botulinumtoxin (Botox) entspannt. Statische Falten und Volumenverluste (Nasolabialfalten, Marionettenfalten) resultieren aus dem Absacken des Gewebes und werden mit Hyaluronsäure-Fillern sanft angehoben. Oft erzielt eine abgestimmte Kombination das harmonischste Resultat.",
    },
    {
      q: "Was kostet eine Faltenbehandlung in Zürich bei MedEsthec?",
      a: "Faltenbehandlungen mit Botox beginnen ab CHF 250.– für 1 Zone (z.B. Zornesfalte). 2 Zonen kosten CHF 450.–, 3 Zonen (Full Face) CHF 550.–. Faltenbehandlungen mit Hyaluron starten ab CHF 450.–. Alle Preise beinhalten eine ausführliche ärztliche Beratung sowie eine kostenlose Verlaufskontrolle nach 14 Tagen.",
    },
    {
      q: "Wie lange dauert die Behandlung und gibt es Ausfallzeiten?",
      a: "Die reine Injektion dauert meist nur 15 bis 20 Minuten («Lunchtime Treatment»). Sie sind unmittelbar danach wieder gesellschaftsfähig. Minimale Rötungen an den Einstichstellen klingen in der Regel innerhalb weniger Stunden ab und können bei Bedarf dezent überschminkt werden.",
    },
    {
      q: "Bleibt meine natürliche Mimik erhalten?",
      a: "Ja, uneingeschränkt. Dipl. Arzt Awad Abuawad praktiziert das moderne Konzept des «Baby-Botox» und des feindosierten Volumenaufbaus. Wir möchten Falten glätten und Müdigkeit aus dem Gesicht nehmen, ohne Ihnen Ihre lebendige, sympathische Ausstrahlung zu rauben.",
    },
    {
      q: "Ab welchem Alter ist eine Faltenbehandlung sinnvoll?",
      a: "Präventive Behandlungen («Prejuvenation») beginnen häufig ab Ende 20 oder Anfang 30, sobald sich feine Mimiklinien auch im Ruhezustand nicht mehr vollständig glätten. Bei tieferen Falten im fortgeschrittenen Alter kombinieren wir Muskelentspannung mit gezieltem Feuchtigkeits- und Kollagenaufbau.",
    },
  ];

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        :root{
          --beige:#f5f0e8;--beige2:#ede7db;--rose:#e8c4b8;--rosedark:#b87060;
          --sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--dark:#2a2a2a;
          --text:#444;--muted:#888;--border:#ddd6cc;
        }
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;line-height:1.65;}
        
        .hero-sec{background:var(--beige);padding:60px 80px 40px;border-bottom:1px solid var(--border);}
        .hero-inner{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1.2fr 0.8fr;gap:60px;align-items:center;}
        .breadcrumb{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:0.08em;color:var(--muted);margin-bottom:24px;text-transform:uppercase;}
        .breadcrumb a{color:var(--muted);text-decoration:none;transition:color 0.2s;}
        .breadcrumb a:hover{color:var(--rosedark);}
        .tag-badge{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--rosedark);display:inline-flex;align-items:center;gap:10px;margin-bottom:14px;font-weight:600;}
        .tag-badge::before{content:'';width:24px;height:1px;background:var(--rosedark);}
        .main-h1{font-family:var(--font-dm-serif),serif;font-size:clamp(32px,3.8vw,56px);color:var(--sage2);line-height:1.15;margin-bottom:20px;font-weight:400;}
        .lead-text{font-size:16px;color:#555;line-height:1.8;margin-bottom:28px;}
        .hero-actions{display:flex;flex-wrap:wrap;gap:16px;align-items:center;}
        .btn-primary{display:inline-block;padding:14px 32px;background:var(--sage);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:background 0.3s;}
        .btn-primary:hover{background:var(--sage2);}
        .btn-secondary{display:inline-block;padding:13px 26px;border:1px solid var(--rosedark);color:var(--rosedark);text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:all 0.3s;}
        .btn-secondary:hover{background:var(--rosedark);color:white;}
        .hero-img-wrap{position:relative;border-radius:4px;overflow:hidden;box-shadow:0 12px 36px rgba(0,0,0,0.08);}
        .hero-img{width:100%;height:380px;object-fit:cover;display:block;}

        .main-container{max-width:1280px;margin:0 auto;padding:70px 80px 100px;display:grid;grid-template-columns:1.4fr 0.8fr;gap:70px;}
        .section-title{font-family:var(--font-dm-serif),serif;font-size:28px;color:var(--sage2);margin:40px 0 18px;font-weight:400;line-height:1.25;}
        .section-title:first-of-type{margin-top:0;}
        .content-p{font-size:15px;color:#4a4a4a;line-height:1.85;margin-bottom:18px;}

        .methods-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .method-card{background:white;padding:20px 22px;border:1px solid var(--border);border-radius:3px;border-left:3px solid var(--rosedark);}
        .method-card h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:6px;}
        .method-card p{font-size:13px;color:#666;line-height:1.6;}

        .steps-list{margin:24px 0 36px;}
        .step-row{display:flex;gap:20px;margin-bottom:20px;background:white;padding:18px 22px;border:1px solid var(--border);border-radius:3px;}
        .step-num{font-family:var(--font-dm-serif),serif;font-size:24px;color:var(--rosedark);min-width:32px;line-height:1;}
        .step-body h4{font-size:15px;font-weight:600;color:var(--sage2);margin-bottom:4px;}
        .step-body p{font-size:13px;color:#555;line-height:1.6;}

        .sidebar{background:white;border:1px solid var(--border);padding:32px;border-radius:4px;position:sticky;top:90px;}
        .sidebar h3{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--sage2);margin-bottom:18px;}
        .info-row{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #f0eae1;font-size:13px;}
        .info-label{color:var(--muted);}
        .info-val{font-weight:500;color:var(--dark);text-align:right;}

        .faq-item{border-bottom:1px solid var(--border);margin-bottom:8px;}
        .faq-question{width:100%;text-align:left;padding:18px 0;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:500;color:var(--sage2);font-family:inherit;}
        .faq-icon{font-size:20px;color:var(--rosedark);transition:transform 0.2s;}
        .faq-answer{padding-bottom:18px;font-size:14px;color:#555;line-height:1.75;}

        @media(max-width:960px){
          .hero-sec{padding:50px 28px 30px;}
          .hero-inner{grid-template-columns:1fr;gap:40px;}
          .main-container{padding:50px 28px;grid-template-columns:1fr;}
          .sidebar{position:static;margin-top:40px;}
          .methods-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <div className="breadcrumb">
              <Link href="/">Startseite</Link> / <Link href="/behandlungen">Behandlungen</Link> / <span>Faltenbehandlung Zürich</span>
            </div>
            <div className="tag-badge">Ganzheitliche Faltenbehandlung · Seefeld</div>
            <h1 className="main-h1">Faltenbehandlung in Zürich — Sanft, Natürlich & ohne OP</h1>
            <p className="lead-text">
              Frische, erholte Ausstrahlung und sichtbare Faltenglättung durch ärztlich abgestimmte Verfahren: Botox für mimische Falten, Hyaluron für Volumenverluste und Biostimulatoren für tiefe Kollagenerneuerung bei MedEsthec an der Seefeldstrasse 187.
            </p>
            <div className="hero-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Termin online buchen
              </a>
              <a href="tel:0442440990" className="btn-secondary">
                Tel. 044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img src="/botox.jpeg" alt="Faltenbehandlung Zürich Seefeld" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Moderne Faltenbehandlung: Ursachen gezielt therapieren</h2>
          <p className="content-p">
            Falten sind nicht gleich Falten. In der modernen ästhetischen Medizin unterscheiden wir präzise zwischen dynamischen Mimikfalten und statischen Schwerkraftfalten. Während Mimikfalten durch tausendfaches Anspannen bestimmter Gesichtsmuskeln entstehen, resultieren statische Falten aus dem natürlichen Abbau von Hyaluron, Kollagen und subkutanem Fettgewebe.
          </p>
          <p className="content-p">
            In der Praxis MedEsthec in Zürich Seefeld wendet <strong>Dipl. Arzt Awad Abuawad</strong> für jede Faltenart das wissenschaftlich fundierte, schonendste Therapieverfahren an. Wir verzichten auf radikale chirurgische Eingriffe und setzen auf die intelligente Kombination von muskelentspannenden Injektionen, feuchtigkeitsspendenden Fillern und innovativer Kollagenstimulation.
          </p>

          <h2 className="section-title">Unsere Methoden zur Faltenglättung im Überblick</h2>
          <div className="methods-grid">
            <div className="method-card">
              <h3>Botulinumtoxin (Botox)</h3>
              <p>Entspannt die mimischen Muskeln an Zornesfalte, Stirn und Krähenfüssen für einen gelassenen Blick ab CHF 250.–.</p>
            </div>
            <div className="method-card">
              <h3>Hyaluronsäure-Filler</h3>
              <p>Gleicht Volumenverluste an Nasolabialfalten, Marionettenlinien und Wangen sofort von unten aus ab CHF 450.–.</p>
            </div>
            <div className="method-card">
              <h3>Biostimulatoren & Skinbooster</h3>
              <p>Stimuliert die körpereigene Kollagenbildung nachhaltig mit Sculptra®, Juläine oder unvernetztem Hyaluron.</p>
            </div>
            <div className="method-card">
              <h3>Endolifting & Laserstraffung</h3>
              <p>Subkutane Straffung von erschlafftem Gewebe an Kinn und Hals mit mikroskopischer Laserfaser ohne Skalpell.</p>
            </div>
          </div>

          <h2 className="section-title">Behandlungsablauf bei Dipl. Arzt Awad Abuawad</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Ärztliche Faltenanalyse</h4>
                <p>Begutachtung des Gesichts in Ruhe und in Bewegung zur exakten Differenzierung der Faltentypen.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Individueller Behandlungsplan</h4>
                <p>Festlegung der optimalen Methode, Produktauswahl und transparente Kostenaufklärung ohne versteckte Gebühren.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Präzise & schmerzarme Injektion</h4>
                <p>Verwendung von mikrofeinen Spezialkanülen mit lokaler Kühlung oder Betäubungscreme. Dauer: 15–30 Minuten.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Kostenlose 14-Tage-Kontrolle</h4>
                <p>Überprüfung des Behandlungsergebnisses zur Sicherstellung perfekter Symmetrie und Natürlichkeit.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufig gestellte Fragen (FAQ) zur Faltenbehandlung</h2>
          <div style={{ marginTop: 20 }}>
            {faqs.map((f, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-icon" style={{ transform: openFaq === i ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                {openFaq === i && <div className="faq-answer">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="sidebar">
            <h3>Faltenbehandlung</h3>
            <div className="info-row">
              <span className="info-label">Standort</span>
              <span className="info-val">Seefeldstrasse 187<br />8008 Zürich</span>
            </div>
            <div className="info-row">
              <span className="info-label">Arzt</span>
              <span className="info-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="info-row">
              <span className="info-label">Methoden</span>
              <span className="info-val">Botox, Hyaluron, Laser</span>
            </div>
            <div className="info-row">
              <span className="info-label">Dauer</span>
              <span className="info-val">ca. 20–30 Minuten</span>
            </div>
            <div className="info-row">
              <span className="info-label">Ausfallzeit</span>
              <span className="info-val">Keine (sofort ausgehfähig)</span>
            </div>
            <div className="info-row">
              <span className="info-label">Botox ab</span>
              <span className="info-val">CHF 250.–</span>
            </div>
            <div className="info-row">
              <span className="info-label">Hyaluron ab</span>
              <span className="info-val">CHF 450.–</span>
            </div>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "block", textAlign: "center", marginTop: 24, padding: "14px 20px" }}>
              Termin online buchen
            </a>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
