"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function HyaluronAltstettenPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wo genau in Zürich Altstetten wird die Hyaluron-Behandlung durchgeführt?",
      a: "Die Behandlungen finden an der Badenerstrasse 621 in 8048 Zürich statt (in den Räumlichkeiten der Hausarztpraxis Altstetten). Der Standort ist hervorragend angebunden: Tramlinie 2 (Haltestelle Farbhof oder Lindenplatz) sowie Buslinie 31 halten wenige Schritte entfernt.",
    },
    {
      q: "Was kostet Lippen aufspritzen in Zürich Altstetten?",
      a: "Eine Lippenunterspritzung mit 1,0 ml hochwertigem Hyaluronsäure-Filler kostet bei MedEsthec ab CHF 450.–. Wangenaufbau beginnt ab CHF 750.– und Jawline-Konturierung ab CHF 800.–. Alle Preise verstehen sich inklusive ärztlicher Voruntersuchung und Nachkontrolle.",
    },
    {
      q: "Wer führt die Filler-Behandlung in Altstetten durch?",
      a: "Alle Injektionen werden persönlich durch Dipl. Arzt Awad Abuawad (Facharzt für Allgemeinmedizin FMH mit langjähriger Spezialisierung auf ästhetische Medizin) durchgeführt. Sie geniessen höchste Schweizer Behandlungsstandards und fundierte anatomische Sicherheit.",
    },
    {
      q: "Wie lange hält das Hyaluron-Ergebnis an?",
      a: "An den Lippen hält das Ergebnis in der Regel 6 bis 9 Monate, im Bereich der Wangen, Jawline und Nasolabialfalten zwischen 12 und 18 Monaten, da der Körper die Hyaluronsäure allmählich auf natürliche Weise abbaut.",
    },
    {
      q: "Ist die Lippenunterspritzung schmerzhaft?",
      a: "Vor Beginn der Behandlung tragen wir eine hochwirksame medizinische Anästhesiecreme auf. Zudem enthalten unsere Premium-Hyaluronsäure-Präparate bereits ein integriertes Lokalanästhetikum (Lidocain), sodass der Einstich kaum spürbar ist.",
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

        .zones-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .zone-card{background:white;padding:20px 22px;border:1px solid var(--border);border-radius:3px;border-left:3px solid var(--rosedark);}
        .zone-card h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:6px;}
        .zone-card p{font-size:13px;color:#666;line-height:1.6;}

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
          .zones-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <div className="breadcrumb">
              <Link href="/">Startseite</Link> / <Link href="/behandlungen">Behandlungen</Link> / <span>Hyaluron Zürich Altstetten</span>
            </div>
            <div className="tag-badge">Standort Zürich Altstetten (Kreis 9)</div>
            <h1 className="main-h1">Hyaluron & Lippen unterspritzen in Zürich Altstetten</h1>
            <p className="lead-text">
              Natürliches Lippenvolumen, sanfte Konturierung und jugendlicher Wangenaufbau mit Premium-Hyaluronsäure an der Badenerstrasse 621. Ärztlich geleitet von Dipl. Arzt Awad Abuawad — harmonische Ergebnisse ohne künstliche Übertreibung.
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
            <img src="/hyaluron.jpg" alt="Hyaluron Lippenunterspritzung Zürich Altstetten" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Ärztliche Hyaluronsäure-Behandlungen in Zürich West</h2>
          <p className="content-p">
            Hyaluronsäure ist ein natürlicher Bestandteil des menschlichen Bindegewebes, der für Elastizität, Feuchtigkeitsbindung und Spannkraft sorgt. Mit zunehmendem Alter verringert sich der Hyalurongehalt der Haut kontinuierlich: Lippen verlieren an Fülle, Mundwinkel sinken ab und die Wangenpartie verliert ihre jugendliche Definition.
          </p>
          <p className="content-p">
            In unserer Praxis an der <strong>Badenerstrasse 621 in Zürich Altstetten</strong> korrigieren wir diese altersbedingten Veränderungen behutsam und typgerecht. Praxisleiter <strong>Dipl. Arzt Awad Abuawad</strong> legt höchsten Wert auf Natürlichkeit. Ziel jeder Filler-Behandlung ist es, Ihre individuellen Gesichtszüge hervorzuheben, statt sie zu verändern.
          </p>

          <h2 className="section-title">Behandlungsschwerpunkte mit Hyaluronsäure</h2>
          <div className="zones-grid">
            <div className="zone-card">
              <h3>Lippen aufspritzen & Kontur</h3>
              <p>Harmonischer Volumenaufbau, Betonung des Amorbogens und Ausgleich leichter Asymmetrien ab CHF 450.–.</p>
            </div>
            <div className="zone-card">
              <h3>Wangenaufbau & Midface Lift</h3>
              <p>Wiederherstellung jugendlicher Projektion im Mittelgesicht und optische Anhebung der Konturen ab CHF 750.–.</p>
            </div>
            <div className="zone-card">
              <h3>Jawline & Kinnkonturierung</h3>
              <p>Präzise Definition der Kieferlinie und Harmonisierung des Profils bei fliehendem Kinn ab CHF 800.–.</p>
            </div>
            <div className="zone-card">
              <h3>Nasolabial- & Marionettenfalten</h3>
              <p>Sanfte Glättung von tiefen Falten zwischen Nase und Mundwinkeln für einen erholten Gesichtsausdruck ab CHF 450.–.</p>
            </div>
          </div>

          <h2 className="section-title">Behandlungsablauf in Zürich Altstetten</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Individuelle Beratung & Gesichtsanalyse</h4>
                <p>Analyse Ihrer Gesichtsproportionen und Besprechung Ihres Wunschvolumens in entspannter Atmosphäre.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Sanfte Betäubung & Vorbereitung</h4>
                <p>Auftragen einer medizinischen Betäubungscreme. Unsere Premium-Filler enthalten zudem schmerzstillendes Lidocain.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Präzise Mikro-Injektion</h4>
                <p>Schonendes Einbringen des Fillers mit feinsten Kanülen für gleichmässige und knotenfreie Resultate.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Kostenlose Nachkontrolle</h4>
                <p>Gemeinsame Begutachtung nach 14 Tagen mit Feinabstimmung, falls gewünscht.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufig gestellte Fragen zu Hyaluron in Altstetten</h2>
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
            <h3>Standort Altstetten</h3>
            <div className="info-row">
              <span className="info-label">Adresse</span>
              <span className="info-val">Badenerstrasse 621<br />8048 Zürich</span>
            </div>
            <div className="info-row">
              <span className="info-label">Öffentlicher Verkehr</span>
              <span className="info-val">Tram 2 (Farbhof)<br />Bus 31 (Lindenplatz)</span>
            </div>
            <div className="info-row">
              <span className="info-label">Arzt</span>
              <span className="info-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="info-row">
              <span className="info-label">Dauer</span>
              <span className="info-val">ca. 30–45 Minuten</span>
            </div>
            <div className="info-row">
              <span className="info-label">Ausfallzeit</span>
              <span className="info-val">Keine (Lunchtime)</span>
            </div>
            <div className="info-row">
              <span className="info-label">Preise Lippen</span>
              <span className="info-val">ab CHF 450.–</span>
            </div>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "block", textAlign: "center", marginTop: 24, padding: "14px 20px" }}>
              Termin vereinbaren
            </a>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
