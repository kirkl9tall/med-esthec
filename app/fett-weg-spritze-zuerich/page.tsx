"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function FettWegSpritzeZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie viel kostet die Fett-weg-Spritze in Zürich bei MedEsthec?",
      a: "Die Behandlungskosten beginnen ab CHF 300.– pro Sitzung für kleine Zonen wie das Doppelkinn oder Hängebäckchen. Für grössere Areale wie Bauch oder Hüften bieten wir transparente Paketpreise ab CHF 500.– an. Eine 3er-Kur ist vergünstigt erhältlich.",
    },
    {
      q: "Wie funktioniert die Fett-weg-Spritze biochemisch?",
      a: "Der Wirkstoffkomplex basiert auf hochreinem Phosphatidylcholin (PPC) und Desoxycholsäure (DOC). PPC ist ein natürlicher Bestandteil aus Sojalecithin, der die Membranen der Fettzellen aufweicht, während Desoxycholsäure das Fett emulgiert. Die zerstörten Fettzellen werden vom Körper auf natürlichem Weg über die Leber verstoffwechselt.",
    },
    {
      q: "Wie viele Behandlungen sind nötig und wann sieht man Resultate?",
      a: "In der Regel werden 2 bis 4 Behandlungen im Abstand von 4 bis 6 Wochen empfohlen. Erste sichtbare Reduktionen zeigen sich etwa 3 bis 4 Wochen nach der ersten Sitzung, wenn der enzymatische Abbauprozess abgeschlossen ist.",
    },
    {
      q: "Ist das Ergebnis der Fett-weg-Spritze dauerhaft?",
      a: "Ja. Einmal aufgelöste Fettzellen können sich im Erwachsenenalter nicht neu bilden. Solange Sie Ihr Körpergewicht im Wesentlichen stabil halten, bleibt das Ergebnis der Konturierung dauerhaft erhalten.",
    },
    {
      q: "Welche Körperstellen können behandelt werden?",
      a: "Besonders erfolgreich behandeln wir das Doppelkinn, verschwommene Jawlines (Hängebäckchen), den Unterbauch, die Flanken («Love Handles»), die Reiterhosen an den Oberschenkeln, BH-Röllchen am Rücken sowie die Oberarme («Winkearme»).",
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

        .areas-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .area-card{background:white;padding:20px 22px;border:1px solid var(--border);border-radius:3px;border-left:3px solid var(--rosedark);}
        .area-card h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:6px;}
        .area-card p{font-size:13px;color:#666;line-height:1.6;}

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
          .areas-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <div className="breadcrumb">
              <Link href="/">Startseite</Link> / <Link href="/behandlungen">Behandlungen</Link> / <span>Fett-weg-Spritze Zürich</span>
            </div>
            <div className="tag-badge">Injektionslipolyse · Zürich Seefeld</div>
            <h1 className="main-h1">Fett-weg-Spritze in Zürich — Gezielte Fettreduktion ohne OP</h1>
            <p className="lead-text">
              Hartnäckige Fettpolster an Doppelkinn, Bauch oder Hüften dauerhaft abbauen — ohne Skalpell, ohne Narben und ohne Narkose. Ärztlich durchgeführt von Dipl. Arzt Awad Abuawad bei MedEsthec an der Seefeldstrasse 187.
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
            <img src="/og-image.jpg" alt="Fett-weg-Spritze Zürich Seefeld" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Gezielte Fettpolster-Auflösung mit Injektionslipolyse</h2>
          <p className="content-p">
            Viele Menschen kennen das Problem: Trotz gesunder Ernährung und regelmässigem Fitnesstraining halten sich kleine, hartnäckige Fettpolster an bestimmten Körperarealen hartnäckig. Ein ausgeprägtes Doppelkinn, sogenannte «Love Handles» an den Flanken oder störende Pölsterchen am Unterbauch lassen sich durch Sport oft kaum beeinflussen.
          </p>
          <p className="content-p">
            Die <strong>Fett-weg-Spritze (medizinisch: Injektionslipolyse)</strong> bietet hier eine hocheffektive, nicht-operative Lösung. Unter ärztlicher Aufsicht von <strong>Dipl. Arzt Awad Abuawad</strong> injizieren wir einen bewährten Wirkstoffkomplex mit mikrofeinen Nadeln direkt in das subkutane Fettgewebe. Die Fettzellen werden schonend zerstört und innerhalb weniger Wochen vom Körper dauerhaft ausgeschieden.
          </p>

          <h2 className="section-title">Beliebte Behandlungsareale bei MedEsthec</h2>
          <div className="areas-grid">
            <div className="area-card">
              <h3>Doppelkinn & Submentalbereich</h3>
              <p>Schärfung des Kinn-Hals-Winkels und Beseitigung des störenden Doppelkinns ab CHF 300.– pro Sitzung.</p>
            </div>
            <div className="area-card">
              <h3>Hängebäckchen (Jowls)</h3>
              <p>Wiederherstellung einer klaren Kinn-Kiefer-Linie durch Entlastung der unteren Wangenpartie ab CHF 300.–.</p>
            </div>
            <div className="area-card">
              <h3>Bauch & Unterbauchfett</h3>
              <p>Glättung lokaler Fettdepots, die sich trotz Diät halten. Spürbare Umfangreduktion ab CHF 450.–.</p>
            </div>
            <div className="area-card">
              <h3>Flanken, Hüften & Reiterhosen</h3>
              <p>Harmonische Silhouette und Taillenformung an den seitlichen Problemzonen ab CHF 450.–.</p>
            </div>
          </div>

          <h2 className="section-title">Der Ablauf Ihrer Behandlung in Zürich Seefeld</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Diagnostik & Anzeichnen des Areals</h4>
                <p>Messung der Fettschichtdicke und präzise Markierung des Zielgebiets im Stehen.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Sanfte Desinfektion & Kühlung</h4>
                <p>Vorbereitung der Haut mit desinfizierender Lösung und lokaler Kälteanästhesie zur Schmerzlinderung.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Rasterförmige Mikro-Injektion</h4>
                <p>Gleichmässige Injektion des lipolytischen Wirkstoffs im Abstand von ca. 1 bis 1,5 cm.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Nachsorge & biologischer Abbau</h4>
                <p>Aufklärung über Trinkmenge (mind. 2–3 Liter Wasser täglich zur Unterstützung der Lymphdrainage).</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufig gestellte Fragen (FAQ) zur Fett-weg-Spritze</h2>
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
            <h3>Fett-weg-Spritze</h3>
            <div className="info-row">
              <span className="info-label">Standort</span>
              <span className="info-val">Seefeldstrasse 187<br />8008 Zürich</span>
            </div>
            <div className="info-row">
              <span className="info-label">Arzt</span>
              <span className="info-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="info-row">
              <span className="info-label">Wirkstoff</span>
              <span className="info-val">Phosphatidylcholin (PPC)</span>
            </div>
            <div className="info-row">
              <span className="info-label">Dauer</span>
              <span className="info-val">ca. 20–30 Minuten</span>
            </div>
            <div className="info-row">
              <span className="info-label">Sitzungen</span>
              <span className="info-val">2–4 empfohlen</span>
            </div>
            <div className="info-row">
              <span className="info-label">Preis ab</span>
              <span className="info-val">CHF 300.–</span>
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
