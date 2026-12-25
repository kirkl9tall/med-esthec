"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function GesichtsreinigungZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie lange dauert eine professionelle Gesichtsreinigung?",
      a: "Die Behandlungsdauer liegt bei ca. 60 Minuten. Je nach Hautzustand und Umfang der Ausreinigung dauert die Sitzung zwischen 45 und 75 Minuten.",
    },
    {
      q: "Welche Methoden kommen bei Jerumed Ästhetik zum Einsatz?",
      a: "Wir setzen auf tatsächlich bewährte Methoden: dermatologische Hautanalyse, Porenöffnung mit Enzymdampf, sterile manuelle Ausreinigung, apparative Aquafacial-Tiefenreinigung, medizinische Fruchtsäurepeelings sowie beruhigende ZO® Skin Health Wirkstoffkonzentrate.",
    },
    {
      q: "An welchen Standorten wird die Behandlung angeboten?",
      a: "Die Gesichtsreinigung wird im gesamten Jerumed Praxisnetzwerk angeboten: Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187) und Dübendorf (Leepüntstrasse 5).",
    },
    {
      q: "Wie buche ich einen Termin?",
      a: "Sie können Ihren Termin bequem online über unser Buchungssystem wählen oder telefonisch unter 044 244 09 90 anfragen.",
    },
    {
      q: "Gibt es eine Ausfallzeit nach der Tiefenreinigung?",
      a: "Nein. Eine leichte, vorübergehende Rötung nach intensiver Ausreinigung klingt dank beruhigender Wirkstoffmaske rasch ab. Sie sind am selben Tag voll gesellschaftsfähig.",
    },
  ];

  const methods = [
    {
      title: "Medizinische Tiefenreinigung & Ausreinigung",
      desc: "Sterile Beseitigung von Mitessern, Talgüberproduktion und verstopften Poren für eine spürbar geklärte Hautoberfläche.",
    },
    {
      title: "Aquafacial & apparative Hydro-Reinigung",
      desc: "Schmerzfreies Vakuum-Verfahren zur intensiven Porensäuberung bei gleichzeitiger Einschleusung von Hyaluronsäure und Vitaminen.",
    },
    {
      title: "Sanfte Fruchtsäure- & Enzympeelings",
      desc: "Gezielte Exfoliation zur sanften Ablösung abgestorbener Hautschüppchen und Stimulation der Zellerneuerung.",
    },
    {
      title: "ZO® Skin Health Pflegekonzepte",
      desc: "Hochwirksame dermatologische Pflegeprotokolle nach Dr. Zein Obagi für eine gesunde, widerstandsfähige Hautbarriere.",
    },
  ];

  const steps = [
    { num: "01", title: "Hautanalyse", desc: "Bestimmung des individuellen Hauttyps, Feuchtigkeitsstatus und der Talgdrüsenaktivität." },
    { num: "02", title: "Vorbereitung", desc: "Gründliche Reinigung und enzymatisches Erweichen der Hornschicht zur Porenöffnung." },
    { num: "03", title: "Tiefenreinigung", desc: "Sterile manuelle Ausreinigung von Unreinheiten sowie apparative Tiefenbefreiung der Poren." },
    { num: "04", title: "Wirkstoffmaske", desc: "Beruhigende Intensivmaske und Einschleusung feuchtigkeitsspendender Antioxidantien." },
    { num: "05", title: "Abschlusspflege", desc: "Medizinischer UV-Lichtschutz (SPF 50+) und individuelle Pflegetipps für Ihre tägliche Routine." },
  ];

  const locations = [
    {
      name: "Hausarztpraxis Altstetten",
      addr: "Badenerstrasse 621, 8048 Zürich",
      tel: "044 244 09 90",
      link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-altstetten",
    },
    {
      name: "Hausarztpraxis Seefeld / MedEsthec",
      addr: "Seefeldstrasse 187, 8008 Zürich",
      tel: "044 244 09 90",
      link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-seefeld",
    },
    {
      name: "Hausarztpraxis Dübendorf",
      addr: "Leepüntstrasse 5, 8600 Dübendorf",
      tel: "044 244 09 90",
      link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-duebendorf",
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
        .main-h1{font-family:var(--font-dm-serif),serif;font-size:clamp(30px,3.5vw,52px);color:var(--sage2);line-height:1.18;margin-bottom:20px;font-weight:400;}

        .lead-text{font-size:16px;color:#555;line-height:1.8;margin-bottom:24px;}
        .keywords-tag-cloud{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 28px;}
        .kw-tag{font-size:12px;padding:6px 12px;background:var(--beige2);color:var(--sage2);border-radius:20px;font-weight:500;}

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
        .method-card{background:white;padding:22px;border:1px solid var(--border);border-radius:4px;border-left:3px solid var(--rosedark);}
        .method-card h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:8px;}
        .method-card p{font-size:13px;color:#666;line-height:1.6;}

        .steps-list{margin:24px 0 36px;}
        .step-row{display:flex;gap:20px;margin-bottom:18px;background:white;padding:18px 22px;border:1px solid var(--border);border-radius:3px;}
        .step-num{font-family:var(--font-dm-serif),serif;font-size:24px;color:var(--rosedark);min-width:32px;line-height:1;}
        .step-body h4{font-size:15px;font-weight:600;color:var(--sage2);margin-bottom:4px;}
        .step-body p{font-size:13px;color:#555;line-height:1.6;}

        .loc-grid{display:grid;grid-template-columns:1fr;gap:14px;margin:24px 0 36px;}
        .loc-card{background:white;padding:18px 22px;border:1px solid var(--border);border-radius:4px;}
        .loc-card h4{font-size:16px;font-weight:600;color:var(--sage2);margin-bottom:4px;}
        .loc-card p{font-size:13px;color:#666;line-height:1.5;margin-bottom:8px;}
        .loc-card a{font-size:12px;color:var(--rosedark);text-decoration:none;font-weight:600;}
        .loc-card a:hover{text-decoration:underline;}

        .faq-block{margin:36px 0;}
        .faq-item{background:white;border:1px solid var(--border);margin-bottom:12px;border-radius:3px;overflow:hidden;}
        .faq-btn{width:100%;text-align:left;padding:18px 22px;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-dm-serif),serif;font-size:17px;color:var(--sage2);}
        .faq-icon{font-size:18px;color:var(--rosedark);transition:transform 0.2s;}
        .faq-body{padding:0 22px 20px;font-size:14px;color:#555;line-height:1.75;}

        .sidebar{position:sticky;top:100px;}
        .sb-box{background:white;border:1px solid var(--border);padding:32px 28px;border-radius:4px;margin-bottom:28px;}
        .sb-title{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--sage2);margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--border);}
        .fact-row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px dashed var(--border);font-size:13px;}
        .fact-label{color:var(--muted);text-transform:uppercase;font-size:11px;letter-spacing:0.05em;}
        .fact-val{font-weight:500;color:var(--dark);text-align:right;}
        .sb-cta-btn{display:block;width:100%;text-align:center;padding:14px;background:var(--sage);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;margin-top:24px;transition:background 0.3s;}
        .sb-cta-btn:hover{background:var(--sage2);}

        @media(max-width:960px){
          .hero-sec{padding:40px 24px 30px;}
          .hero-inner{grid-template-columns:1fr;gap:32px;}
          .main-container{padding:45px 24px;grid-template-columns:1fr;gap:40px;}
          .sidebar{position:static;}
          .methods-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <div className="breadcrumb">
              <Link href="/">Startseite</Link>
              <span>/</span>
              <Link href="/behandlungen">Behandlungen</Link>
              <span>/</span>
              <span>Gesichtsreinigung Zürich</span>
            </div>
            <div className="tag-badge">Jerumed Ästhetik · Tiefenreinigung Gesicht</div>
            <h1 className="main-h1">Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik</h1>
            
            <p className="lead-text">
              Erleben Sie hochwirksame <strong>Tiefenreinigung Gesicht Zürich</strong> und professionelle <strong>Hautpflege und Gesichtsreinigung</strong>. Unsere Fachkräfte für <strong>kosmetische Gesichtsbehandlung</strong> befreien die Haut von Verhornungen, Talgüberproduktion und Unreinheiten für ein klares, ebenmässiges Hautbild.
            </p>

            <div className="keywords-tag-cloud">
              <span className="kw-tag">Professionelle Gesichtsreinigung Zürich</span>
              <span className="kw-tag">Tiefenreinigung Gesicht Zürich</span>
              <span className="kw-tag">Kosmetische Gesichtsbehandlung</span>
              <span className="kw-tag">Hautpflege und Gesichtsreinigung</span>
              <span className="kw-tag">Gesichtsreinigung Altstetten, Seefeld und Dübendorf</span>
            </div>

            <div className="hero-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Termin online vereinbaren
              </a>
              <a href="tel:+41442440990" className="btn-secondary">
                044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img src="/zo_skinhealth.webp" alt="Professionelle Gesichtsreinigung Zürich – Jerumed Ästhetik" className="hero-img" />
          </div>
        </div>
      </section>

      <div style={{ background: "var(--cream)" }}>
        <div className="main-container">
          <main>
            <h2 className="section-title">Angebotene Behandlungsmethoden</h2>
            <p className="content-p">
              Jerumed Ästhetik verbindet medizinische Dermatologie mit fortschrittlicher Kosmetik. Wir setzen auf tatsächliche, wissenschaftlich fundierte Behandlungsmethoden:
            </p>
            <div className="methods-grid">
              {methods.map((m, idx) => (
                <div className="method-card" key={idx}>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="section-title">Ablauf der Gesichtsreinigung</h2>
            <p className="content-p">
              Die Behandlung folgt einem strukturierten, fünfstufigen Protokoll zur optimalen Regeneration Ihrer Haut:
            </p>
            <div className="steps-list">
              {steps.map((st, idx) => (
                <div className="step-row" key={idx}>
                  <div className="step-num">{st.num}</div>
                  <div className="step-body">
                    <h4>{st.title}</h4>
                    <p>{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="section-title">Standorte im Praxennetzwerk Jerumed</h2>
            <p className="content-p">
              <strong>Gesichtsreinigung Altstetten, Seefeld und Dübendorf</strong>: Wählen Sie den für Sie am besten erreichbaren Standort:
            </p>
            <div className="loc-grid">
              {locations.map((loc, idx) => (
                <div className="loc-card" key={idx}>
                  <h4>{loc.name}</h4>
                  <p>{loc.addr} · Tel: {loc.tel}</p>
                  <a href={loc.link} target="_blank" rel="noopener noreferrer">Standortdetails auf Praxen Jerumed ↗</a>
                </div>
              ))}
            </div>

            <h2 className="section-title">Häufig gestellte Fragen (FAQ)</h2>
            <div className="faq-block">
              {faqs.map((f, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="faq-item" key={idx}>
                    <button className="faq-btn" onClick={() => setOpenFaq(isOpen ? null : idx)}>
                      <span>{f.q}</span>
                      <span className="faq-icon" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
                    </button>
                    {isOpen && <div className="faq-body">{f.a}</div>}
                  </div>
                );
              })}
            </div>
          </main>

          <aside className="sidebar">
            <div className="sb-box">
              <div className="sb-title">Behandlungsüberblick</div>
              <div className="fact-row">
                <span className="fact-label">Behandlungsdauer</span>
                <span className="fact-val">ca. 60 Minuten</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Intervall</span>
                <span className="fact-val">Alle 4–6 Wochen</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Ausfallzeit</span>
                <span className="fact-val">Keine</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Hauttyp</span>
                <span className="fact-val">Alle Hauttypen</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Termin</span>
                <span className="fact-val">Online / Telefon</span>
              </div>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
                Termin online vereinbaren
              </a>
            </div>

            <div className="sb-box" style={{ background: "var(--beige)" }}>
              <div className="sb-title">Terminbuchung & Standorte</div>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                <strong>Jerumed Ästhetik</strong><br />
                📞 044 244 09 90<br />
                ✉️ jerumed@hin.ch<br /><br />
                Standorte:<br />
                • Zürich Altstetten (Badenerstr. 621)<br />
                • Zürich Seefeld (Seefeldstr. 187)<br />
                • Dübendorf (Leepüntstr. 5)
              </p>
            </div>
          </aside>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}

