"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function PRPHaareZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie wirkt die PRP-Eigenbluttherapie gegen Haarausfall?",
      a: "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
    },
    {
      q: "An welchen Standorten wird die PRP-Haarbehandlung angeboten?",
      a: "Die PRP Haarbehandlung steht Ihnen im Praxennetzwerk Jerumed an vier Standorten zur Verfügung: Zürich Altstetten, Zürich Seefeld, Dübendorf und Praxis Felsenau (Wald ZH).",
    },
    {
      q: "Was kostet die PRP Haarbehandlung in Zürich?",
      a: "Eine Einzelsitzung zur Stärkung der Haarwurzeln kostet CHF 350.–. Für ein optimales, nachhaltiges Ergebnis empfiehlt sich eine 3er-Kur für CHF 900.–.",
    },
    {
      q: "Besteht ein Allergierisiko bei Eigenblut?",
      a: "Nein. Da zu 100 % körpereigenes Blutplasma verwendet wird, gibt es keine Fremdstoffe und kein Risiko für allergische Reaktionen.",
    },
    {
      q: "Wann sind die ersten Resultate bei Haarwachstum sichtbar?",
      a: "Der Haarausfall stoppt häufig bereits nach der zweiten Behandlung. Neue, kräftigere Haare und eine Verdichtung der Haarfollikel zeigen sich typischerweise nach 3 bis 6 Monaten.",
    },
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
    {
      name: "Praxis Felsenau (Wald ZH)",
      addr: "Rosenthalstrasse 7A, 8636 Wald ZH",
      tel: "055 246 15 15",
      link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-wald",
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
        
        .quote-box{background:white;border-left:4px solid var(--rosedark);padding:20px 24px;border-radius:4px;margin-bottom:24px;box-shadow:0 4px 16px rgba(0,0,0,0.04);}
        .quote-text{font-size:15px;color:var(--dark);line-height:1.75;font-style:italic;}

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

        .keywords-tag-cloud{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 30px;}
        .kw-tag{font-size:12px;padding:6px 12px;background:var(--beige2);color:var(--sage2);border-radius:20px;font-weight:500;}

        .loc-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .loc-card{background:white;padding:20px;border:1px solid var(--border);border-radius:4px;}
        .loc-card h4{font-size:16px;font-weight:600;color:var(--sage2);margin-bottom:6px;}
        .loc-card p{font-size:13px;color:#666;line-height:1.5;margin-bottom:10px;}
        .loc-card a{font-size:12px;color:var(--rosedark);text-decoration:none;font-weight:600;}
        .loc-card a:hover{text-decoration:underline;}

        .steps-list{margin:24px 0 36px;}
        .step-row{display:flex;gap:20px;margin-bottom:18px;background:white;padding:18px 22px;border:1px solid var(--border);border-radius:3px;}
        .step-num{font-family:var(--font-dm-serif),serif;font-size:24px;color:var(--rosedark);min-width:32px;line-height:1;}
        .step-body h4{font-size:15px;font-weight:600;color:var(--sage2);margin-bottom:4px;}
        .step-body p{font-size:13px;color:#555;line-height:1.6;}

        .doctor-card{background:var(--beige);padding:28px;border-radius:4px;margin:32px 0;display:flex;gap:24px;align-items:center;border:1px solid var(--border);}
        .doctor-avatar{width:90px;height:90px;border-radius:50%;object-fit:cover;border:2px solid white;flex-shrink:0;}
        .doctor-info h4{font-family:var(--font-dm-serif),serif;font-size:20px;color:var(--sage2);margin-bottom:4px;}
        .doctor-info .role{font-size:12px;letter-spacing:0.08em;color:var(--rosedark);text-transform:uppercase;margin-bottom:8px;font-weight:600;}
        .doctor-info p{font-size:13px;color:#555;line-height:1.6;}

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
          .loc-grid{grid-template-columns:1fr;}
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
              <span>PRP Haare Zürich</span>
            </div>
            <div className="tag-badge">Jerumed Ästhetik · Haarwachstum Behandlung Zürich</div>
            <h1 className="main-h1">PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall</h1>
            
            <div className="quote-box">
              <p className="quote-text">
                „Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.“
              </p>
            </div>

            <p className="lead-text">
              Stoppen Sie Haarausfall und aktivieren Sie das natürliche Haarwachstum durch körpereigene Wachstumsfaktoren. Die <strong>PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau</strong> steht Ihnen im gesamten Praxisnetzwerk Jerumed zur Verfügung.
            </p>

            <div className="keywords-tag-cloud">
              <span className="kw-tag">PRP Haare Zürich</span>
              <span className="kw-tag">PRP gegen Haarausfall</span>
              <span className="kw-tag">Eigenbluttherapie Haare</span>
              <span className="kw-tag">Haarwachstum Behandlung Zürich</span>
              <span className="kw-tag">Altstetten · Seefeld · Dübendorf · Felsenau</span>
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
            <img src="/prp-before-after.webp" alt="PRP Haarbehandlung Zürich – Eigenbluttherapie bei Haarausfall" className="hero-img" />
          </div>
        </div>
      </section>

      <div style={{ background: "var(--cream)" }}>
        <div className="main-container">
          <main>
            <h2 className="section-title">Wie wirkt PRP gegen Haarausfall?</h2>
            <p className="content-p">
              Die Eigenbluttherapie für Haare (Platelet-Rich Plasma) nutzt die regenerative Kraft Ihrer eigenen Thrombozyten. Diese enthalten hochkonzentrierte Wachstumsfaktoren (PDGF, VEGF, FGF), welche die Blutgefässneubildung um die Haarwurzeln stimulieren und miniaturisierte Haarfollikel reaktivieren.
            </p>
            <p className="content-p">
              Durch die Mikroinjektionen in die Kopfhaut wird die anagene Wachstumsphase des Haares verlängert, der Haarausfall effektiv gebremst und dünner werdendes Haar gestärkt.
            </p>

            <h2 className="section-title">Ablauf der PRP Haarbehandlung</h2>
            <div className="steps-list">
              <div className="step-row">
                <div className="step-num">01</div>
                <div className="step-body">
                  <h4>Venenblutentnahme</h4>
                  <p>Schmerzfreie Entnahme einer kleinen Menge Blut (ca. 10–15 ml) mit sterilen Spezialröhrchen.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">02</div>
                <div className="step-body">
                  <h4>Zentrifugation & Aufbereitung</h4>
                  <p>Exakt kalibrierte Zentrifugation trennt das hochkonzentrierte Thrombozytenplasma von den Erythrozyten.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">03</div>
                <div className="step-body">
                  <h4>Präzise Mikroinjektion</h4>
                  <p>Das aktivierte Plasma wird mit feinsten Nadeln schmerzarm in die betroffenen Areale der Kopfhaut injiziert.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">04</div>
                <div className="step-body">
                  <h4>Regeneration & Alltag</h4>
                  <p>Keine Ausfallzeit – Sie können Ihren gewohnten Tagesablauf sofort wieder aufnehmen.</p>
                </div>
              </div>
            </div>

            <h2 className="section-title">Standorte im Praxennetzwerk Jerumed</h2>
            <p className="content-p">
              Patientinnen und Patienten können die PRP Haarbehandlung an vier flexiblen Standorten in Anspruch nehmen:
            </p>
            <div className="loc-grid">
              {locations.map((loc, idx) => (
                <div className="loc-card" key={idx}>
                  <h4>{loc.name}</h4>
                  <p>{loc.addr}<br />📞 {loc.tel}</p>
                  <a href={loc.link} target="_blank" rel="noopener noreferrer">Praxisdetails auf Praxen Jerumed ↗</a>
                </div>
              ))}
            </div>

            <div className="doctor-card">
              <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad — Ärztliche Leitung Jerumed" className="doctor-avatar" />
              <div className="doctor-info">
                <div className="role">Ärztliche Leitung Jerumed</div>
                <h4>Dipl. Arzt Awad Abuawad</h4>
                <p>
                  Als erfahrener Mediziner stellt Dipl. Arzt Abuawad höchste Standards bei der Gewinnung und Applikation des plättchenreichen Plasmas sicher, um bestmögliche biologische Ergebnisse für Ihre Haardichte zu erzielen.
                </p>
              </div>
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
              <div className="sb-title">Behandlungsprofil</div>
              <div className="fact-row">
                <span className="fact-label">Indikation</span>
                <span className="fact-val">Haarausfall & Ausdünnung</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Dauer</span>
                <span className="fact-val">ca. 45 Minuten</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Einzelsitzung</span>
                <span className="fact-val">CHF 350.–</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">3er-Aufbaukur</span>
                <span className="fact-val">CHF 900.–</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Material</span>
                <span className="fact-val">100% autologes Plasma</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Ausfallzeit</span>
                <span className="fact-val">Keine</span>
              </div>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
                Termin online buchen
              </a>
            </div>

            <div className="sb-box" style={{ background: "var(--beige)" }}>
              <div className="sb-title">Zentrale Buchung & Beratung</div>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                <strong>Jerumed Ästhetik & Praxennetzwerk</strong><br />
                📞 044 244 09 90<br />
                ✉️ jerumed@hin.ch<br /><br />
                Standorte:<br />
                • Zürich Altstetten (Badenerstr. 621)<br />
                • Zürich Seefeld (Seefeldstr. 187)<br />
                • Dübendorf (Leepüntstr. 5)<br />
                • Wald ZH / Felsenau (Rosenthalstr. 7A)
              </p>
            </div>
          </aside>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}

