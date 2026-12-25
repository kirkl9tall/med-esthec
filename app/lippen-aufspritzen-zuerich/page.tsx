"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function LippenAufspritzenZuerichPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie viel kostet Lippen aufspritzen in Zürich bei MedEsthec?",
      a: "Die Kosten für eine professionelle Lippenunterspritzung mit 1,0 ml Premium-Hyaluronsäure beginnen bei MedEsthec in Zürich Seefeld ab CHF 450.–. Der Preis beinhaltet die ausführliche ärztliche Vorbesprechung, die Lokalanästhesie sowie eine kostenlose Verlaufskontrolle nach 14 Tagen.",
    },
    {
      q: "Wie wird verhindert, dass die Lippen künstlich oder übertrieben wirken?",
      a: "Praxisleiter Dipl. Arzt Awad Abuawad praktiziert das Prinzip des «Micro-Dosing» und der anatomischen Harmonie. Das bedeutet: Wir achten streng auf das natürliche Verhältnis von Ober- zu Unterlippe (Goldener Schnitt 1:1.6). Das Ergebnis ist ein sinnlicher, sanfter Schmollmund («Kissable Lips»), der vollkommen authentisch bleibt.",
    },
    {
      q: "Was muss ich in den ersten Tagen nach der Lippenunterspritzung beachten?",
      a: "In den ersten 24 Stunden sollten Sie auf heisse Getränke, scharfes Essen, Alkohol, Lippenstift und intensiven Sport verzichten. Kühlen Sie die Lippen behutsam mit einem sauberen Kühlpad. Eine leichte Schwellung ist völlig normal und klingt meist nach 24 bis 48 Stunden ab.",
    },
    {
      q: "Was passiert, wenn mir das Ergebnis nicht gefällt (Hylase)?",
      a: "Da wir ausschliesslich biologisch abbaubare Hyaluronsäure verwenden, kann das Ergebnis im Notfall oder bei Nichtgefallen mit dem Enzym Hylase (Hyaluronidase) innerhalb weniger Stunden vollständig und spurlos aufgelöst werden. Das gibt Ihnen maximale Sicherheit.",
    },
    {
      q: "Wie lange hält das Lippenvolumen an?",
      a: "Bei einer Erstbehandlung hält das Volumen in der Regel 6 bis 9 Monate. Durch regelmässige Auffrischungen verlängert sich das Ergebnis oft auf bis zu 12 Monate, da sich das körpereigene Gewebe an das Volumen anpasst.",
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

        .features-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .feature-card{background:white;padding:20px 22px;border:1px solid var(--border);border-radius:3px;border-left:3px solid var(--rosedark);}
        .feature-card h3{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:6px;}
        .feature-card p{font-size:13px;color:#666;line-height:1.6;}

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
          .features-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <div className="breadcrumb">
              <Link href="/">Startseite</Link> / <Link href="/behandlungen">Behandlungen</Link> / <span>Lippen aufspritzen Zürich</span>
            </div>
            <div className="tag-badge">Ästhetische Medizin · Zürich Seefeld</div>
            <h1 className="main-h1">Lippen aufspritzen in Zürich — Natürlich & Harmonisch</h1>
            <p className="lead-text">
              Perfekt proportionierte, samtweiche Lippen mit sanftem Schwung und natürlichem Volumen. Bei MedEsthec an der Seefeldstrasse 187 führt Dipl. Arzt Awad Abuawad jede Lippenunterspritzung mit feinsten Spezialkanülen und Premium-Hyaluronsäure durch.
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
            <img src="/hyaluron.jpg" alt="Lippen aufspritzen in Zürich Seefeld" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Die Kunst der natürlichen Lippenunterspritzung</h2>
          <p className="content-p">
            Schöne Lippen stehen für Jugendlichkeit, Sinnlichkeit und Vitalität. Doch viele Frauen und Männer scheuen den Schritt zum Aufspritzen aus Angst vor übertriebenen «Schlauchbootlippen» oder unnatürlichen Wulsten. Bei MedEsthec in Zürich Seefeld verfolgen wir ein klares Gegenkonzept: <strong>French Lip & Natural Contour</strong>.
          </p>
          <p className="content-p">
            Unser ärztlicher Leiter <strong>Dipl. Arzt Awad Abuawad</strong> analysiert vor jedem Einstich die individuelle Anatomie Ihrer Lippen: die Höhe des Philtrums, die Definition des Amorbogens sowie das harmonische Grössenverhältnis zwischen Ober- und Unterlippe. Wir bauen das Volumen behutsam in mikrofeinen Schichten auf, sodass die Lippen weich, elastisch und vollkommen natürlich bleiben.
          </p>

          <h2 className="section-title">Techniken & Behandlungsziele bei MedEsthec</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Definition der Lippenkontur</h3>
              <p>Feine Akzentuierung des Lippenrandes (Vermilion Border) zur Glättung kleiner Plisseefältchen (Raucherfältchen).</p>
            </div>
            <div className="feature-card">
              <h3>Subtiler Volumenaufbau</h3>
              <p>Gleichmässige Fülle des Lippenrot-Körpers für mehr Plastizität und Tiefenhydratation ohne Verhärtungen.</p>
            </div>
            <div className="feature-card">
              <h3>Amorbogen & Philtrum-Betonung</h3>
              <p>Harmonische Ausformung der oberen Herzform und dezente Hebung der herabgesunkenen Mundwinkel.</p>
            </div>
            <div className="feature-card">
              <h3>Asymmetrie-Ausgleich</h3>
              <p>Präzise Korrektur von angeborenen oder narbenbedingten Ungleichheiten zwischen linker und rechter Lippenseite.</p>
            </div>
          </div>

          <h2 className="section-title">Der Behandlungsablauf bei MedEsthec Zürich</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Ärztliche Beratung & Fotodokumentation</h4>
                <p>Gemeinsame Bestimmung der gewünschten Form und Prüfung von Kontraindikationen.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Effektive Betäubung für schmerzfreies Behandeln</h4>
                <p>Einwirken einer hochwirksamen Anästhesiecreme (ca. 15 Minuten) für maximale Entspannung.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Mikro-Injektionstechnik</h4>
                <p>Präzises Einbringen der Premium-Hyaluronsäure mit ultrafeinen Nadeln. Dauer: ca. 15–20 Minuten.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Nachsorge & 14-Tage-Kontrolle</h4>
                <p>Auftragen eines regenerierenden Pflegebalsams und Einladung zur kostenlosen Nachkontrolle.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufig gestellte Fragen (FAQ) zum Lippen aufspritzen</h2>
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
            <h3>Lippenunterspritzung</h3>
            <div className="info-row">
              <span className="info-label">Standort</span>
              <span className="info-val">Seefeldstrasse 187<br />8008 Zürich</span>
            </div>
            <div className="info-row">
              <span className="info-label">Arzt</span>
              <span className="info-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="info-row">
              <span className="info-label">Filler</span>
              <span className="info-val">Premium-Hyaluronsäure</span>
            </div>
            <div className="info-row">
              <span className="info-label">Dauer</span>
              <span className="info-val">ca. 30 Minuten</span>
            </div>
            <div className="info-row">
              <span className="info-label">Haltbarkeit</span>
              <span className="info-val">6 bis 9 Monate</span>
            </div>
            <div className="info-row">
              <span className="info-label">Preis ab</span>
              <span className="info-val">CHF 450.– (1,0 ml)</span>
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
