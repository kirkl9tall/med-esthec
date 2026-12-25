"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function PRPZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie wirkt die PRP-Behandlung bei Haarausfall und zur Hautverjüngung?",
      a: "Durch das Zentrifugieren Ihres Blutes gewinnen wir hochkonzentriertes Plasma, das reich an Wachstumsfaktoren ist. An der Kopfhaut regt dies die Durchblutung und Zellteilung der Haarfollikel an; im Gesicht stimuliert es die Kollagenneubildung für straffe, frische Haut.",
    },
    {
      q: "Was kostet PRP in Zürich bei MedEsthec?",
      a: "Eine Einzelsitzung für Haare oder Gesicht (Vampir-Lifting) kostet CHF 350.–. Die empfohlene 3er-Aufbaukur bieten wir für CHF 900.– an.",
    },
    {
      q: "Gibt es bei PRP Allergierisiken?",
      a: "Nein. Da ausschliesslich körpereigenes Blutplasma ohne körperfremde Zusätze verwendet wird, sind Unverträglichkeiten oder allergische Reaktionen ausgeschlossen.",
    },
    {
      q: "Wann sind die ersten Ergebnisse sichtbar?",
      a: "Beim Vampir-Lifting tritt der Frischeeffekt nach 2 bis 3 Wochen ein. Bei Haarausfall stoppt der übermässige Verlust meist nach der 2. Sitzung; sichtbarer Neuwuchs zeigt sich typischerweise nach 3 bis 6 Monaten.",
    },
    {
      q: "Wie vereinbare ich einen Termin in Zürich Seefeld?",
      a: "Sie können Ihren Termin bequem online über unser Buchungssystem buchen oder telefonisch unter 044 244 09 90 anfragen.",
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
          .zones-grid{grid-template-columns:1fr;}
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
              <span>PRP Zürich</span>
            </div>
            <div className="tag-badge">Biologische Eigenbluttherapie Zürich</div>
            <h1 className="main-h1">PRP Behandlung in Zürich</h1>
            <p className="lead-text">
              100 % natürliche Geweberegeneration und Zellstimulation mit konzentriertem körpereigenem Blutplasma (Platelet-Rich Plasma). In unserer Praxis an der Seefeldstrasse 187 wendet <strong>Dipl. Arzt Awad Abuawad</strong> die PRP-Therapie erfolgreich gegen Haarausfall und als revitalisierendes Vampir-Lifting für das Gesicht an.
            </p>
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
            <img src="/prp-before-after.webp" alt="PRP Behandlung Zürich — MedEsthec" className="hero-img" />
          </div>
        </div>
      </section>

      <div style={{ background: "var(--cream)" }}>
        <div className="main-container">
          <main>
            <h2 className="section-title">Wie wirkt Platelet-Rich Plasma (PRP)?</h2>
            <p className="content-p">
              Die PRP-Behandlung basiert auf der hochkonzentrierten Kraft Ihrer eigenen Blutplättchen (Thrombozyten). In diesen Plättchen befinden sich lebenswichtige Wachstumsfaktoren wie PDGF, TGF-β und VEGF, die der Körper bei Verletzungen zur Gewebeneubildung und Kollagenbildung ausschüttet.
            </p>
            <p className="content-p">
              Durch eine kurze Zentrifugation einer kleinen Blutprobe trennen wir die roten Blutkörperchen vom plättchenreichen Plasma. Dieses aktivierte Plasma wird punktgenau in die Zielregion injiziert: An der Kopfhaut stoppt es den Zelltod der Haarfollikel und stimuliert das Haarwachstum; in der Gesichtshaut aktiviert es die Bindegewebszellen für einen jugendlichen, straffen Teint.
            </p>

            <h2 className="section-title">Anwendungsgebiete bei MedEsthec</h2>
            <div className="zones-grid">
              <div className="zone-card">
                <h3>Haarausfall (Kopfhaut)</h3>
                <p>Verlangsamt erblich bedingten und diffusen Haarausfall, stärkt die Haarwurzeln und verdichtet dünner werdendes Haar.</p>
              </div>
              <div className="zone-card">
                <h3>Vampir-Lifting (Gesicht)</h3>
                <p>Glättet Knitterfältchen, verbessert die Hautelastizität und mildert dunkle Augenringe nachhaltig.</p>
              </div>
              <div className="zone-card">
                <h3>Hals & Dekolleté</h3>
                <p>Regeneriert sonnengeschädigte und knittrige Hautstrukturen am Hals ohne körperfremde Füllstoffe.</p>
              </div>
              <div className="zone-card">
                <h3>Aknenarben & Textur</h3>
                <p>Fördert die Bildung von gesundem Ersatzgewebe und verfeinert unruhige, vernarbte Hautareale.</p>
              </div>
            </div>

            <h2 className="section-title">Ablauf der PRP-Sitzung in Zürich</h2>
            <div className="steps-list">
              <div className="step-row">
                <div className="step-num">01</div>
                <div className="step-body">
                  <h4>Blutentnahme</h4>
                  <p>Schmerzfreie Entnahme von rund 10 ml Blut aus der Armvene mit speziellem PRP-Röhrchen.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">02</div>
                <div className="step-body">
                  <h4>Zentrifugation</h4>
                  <p>Exakt gesteuerte Zentrifugation zur Isolierung des thrombozytenreichen Plasmas (ca. 10 Minuten).</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">03</div>
                <div className="step-body">
                  <h4>Mikroinjektion</h4>
                  <p>Präzise Injektion mit feinsten Mesonadeln in Kopfhaut oder Dermis unter leichter Betäubung.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">04</div>
                <div className="step-body">
                  <h4>Regeneration</h4>
                  <p>Sofort gesellschaftsfähig. Keine Ausfallzeit, leichte Rötungen klingen nach wenigen Stunden ab.</p>
                </div>
              </div>
            </div>

            <div className="doctor-card">
              <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad — PRP Spezialist Zürich" className="doctor-avatar" />
              <div className="doctor-info">
                <div className="role">Ärztliche Leitung</div>
                <h4>Dipl. Arzt Awad Abuawad</h4>
                <p>
                  Als erfahrener Mediziner FMH legt Dipl. Arzt Abuawad grössten Wert auf sterile Laborstandards und eine individuelle Dosierung für optimale biologische Ergebnisse.
                </p>
              </div>
            </div>

            <h2 className="section-title">Häufige Fragen zur PRP Behandlung (FAQ)</h2>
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
              <div className="sb-title">PRP Fakten</div>
              <div className="fact-row">
                <span className="fact-label">Dauer</span>
                <span className="fact-val">45–60 Minuten</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Preis Einzelsitzung</span>
                <span className="fact-val">CHF 350.–</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">3er-Vorteilskur</span>
                <span className="fact-val">CHF 900.–</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Wirkstoff</span>
                <span className="fact-val">100% körpereigenes Plasma</span>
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
              <div className="sb-title">Standort Seefeld</div>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                <strong>MedEsthec Zürich</strong><br />
                Seefeldstrasse 187<br />
                8008 Zürich (Kreis 8)<br /><br />
                📞 044 244 09 90<br />
                🚋 Tram 2, 4 (Fröhlichstrasse / Wildbach)<br />
                🚆 Bahnhof Tiefenbrunnen
              </p>
            </div>
          </aside>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}
