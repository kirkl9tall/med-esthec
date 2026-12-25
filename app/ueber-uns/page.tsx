"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function UeberUnsPage() {
  const [lang, setLang] = useState<Lang>("de");

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --beige: #f5f0e8; --beige2: #ede7db; --rose: #e8c4b8; --rose2: #d4a090;
          --rosedark: #b87060; --sage: #4a5e4a; --sage2: #3a4e3a;
          --cream: #faf8f4; --dark: #2a2a2a; --text: #444; --muted: #888;
          --white: #ffffff; --border: #ddd6cc;
        }
        body { font-family: var(--font-dm-sans), sans-serif; color: var(--text); background: var(--cream); font-weight: 300; line-height: 1.7; }
        
        .hero-banner { background: var(--beige); padding: 60px 80px 45px; border-bottom: 1px solid var(--border); }
        .hero-wrap { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 60px; align-items: center; }
        .tagline { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--rosedark); display: flex; align-items: center; gap: 10px; margin-bottom: 14px; font-weight: 600; }
        .tagline::before { content: ''; width: 28px; height: 1px; background: var(--rosedark); }
        .page-h1 { font-family: var(--font-dm-serif), serif; font-size: clamp(32px, 3.8vw, 54px); color: var(--sage2); line-height: 1.15; margin-bottom: 18px; }
        .page-lead { font-size: 16px; color: #555; line-height: 1.75; margin-bottom: 24px; }
        .hero-cta { display: flex; gap: 14px; flex-wrap: wrap; }
        .btn-book { display: inline-block; padding: 14px 28px; background: var(--sage); color: white; text-decoration: none; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; border-radius: 2px; font-weight: 500; transition: background 0.3s; }
        .btn-book:hover { background: var(--sage2); }
        .btn-call { display: inline-block; padding: 13px 24px; border: 1px solid var(--rosedark); color: var(--rosedark); text-decoration: none; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; border-radius: 2px; font-weight: 500; transition: all 0.3s; }
        .btn-call:hover { background: var(--rosedark); color: white; }

        .hero-media { border-radius: 4px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,0.08); position: relative; }
        .hero-media img { width: 100%; height: 380px; object-fit: cover; object-position: top center; display: block; }
        .media-tag { position: absolute; bottom: 16px; left: 16px; background: rgba(255,255,255,0.95); padding: 10px 16px; border-radius: 4px; font-size: 12px; color: var(--dark); border: 1px solid var(--border); }

        .content-wrap { max-width: 1280px; margin: 0 auto; padding: 70px 80px 100px; display: grid; grid-template-columns: 1.4fr 0.8fr; gap: 70px; }
        .article-sec h2 { font-family: var(--font-dm-serif), serif; font-size: 27px; color: var(--sage2); margin: 42px 0 16px; line-height: 1.25; }
        .article-sec h2:first-of-type { margin-top: 0; }
        .prose-text { font-size: 15px; line-height: 1.85; color: #4a4a4a; margin-bottom: 20px; }

        .quote-box { background: var(--beige); border-left: 3px solid var(--rosedark); padding: 22px 28px; margin: 28px 0; border-radius: 0 4px 4px 0; font-family: var(--font-dm-serif), serif; font-size: 19px; color: var(--sage2); line-height: 1.5; font-style: italic; }

        .philosophy-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 28px 0 36px; }
        .philo-item { background: white; border: 1px solid var(--border); border-radius: 4px; padding: 22px; }
        .philo-icon { font-size: 24px; color: var(--rosedark); margin-bottom: 10px; }
        .philo-item h3 { font-family: var(--font-dm-serif), serif; font-size: 18px; color: var(--sage2); margin-bottom: 8px; }
        .philo-item p { font-size: 13px; color: #555; line-height: 1.65; }

        .stats-banner { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 36px 0; }
        .stat-card { background: white; border: 1px solid var(--border); padding: 22px; text-align: center; border-radius: 4px; }
        .stat-num { font-family: var(--font-dm-serif), serif; font-size: 32px; color: var(--rosedark); margin-bottom: 4px; }
        .stat-label { font-size: 12px; letter-spacing: 0.05em; color: var(--muted); text-transform: uppercase; }

        .loc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 28px 0 36px; }
        .loc-card { background: white; border: 1px solid var(--border); padding: 24px; border-radius: 4px; border-top: 3px solid var(--sage); }
        .loc-card h3 { font-family: var(--font-dm-serif), serif; font-size: 19px; color: var(--sage2); margin-bottom: 8px; }
        .loc-card p { font-size: 13px; color: #555; line-height: 1.65; margin-bottom: 12px; }
        .loc-card ul { list-style: none; padding: 0; font-size: 13px; color: #555; }
        .loc-card li { margin-bottom: 6px; padding-left: 18px; position: relative; }
        .loc-card li::before { content: '•'; position: absolute; left: 4px; color: var(--rosedark); font-weight: bold; }

        .services-menu { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 24px 0 36px; }
        .svc-link { display: flex; align-items: center; justify-content: space-between; background: white; border: 1px solid var(--border); padding: 14px 18px; border-radius: 4px; text-decoration: none; color: inherit; font-size: 14px; transition: all 0.2s; }
        .svc-link:hover { border-color: var(--rosedark); transform: translateX(3px); color: var(--rosedark); }

        .sticky-side { position: sticky; top: 90px; }
        .side-box { background: white; border: 1px solid var(--border); padding: 30px 26px; border-radius: 4px; margin-bottom: 26px; }
        .side-title { font-family: var(--font-dm-serif), serif; font-size: 21px; color: var(--sage2); margin-bottom: 18px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }
        .fact-row { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px dashed var(--border); font-size: 13px; }
        .fact-k { color: var(--muted); font-size: 12px; text-transform: uppercase; }
        .fact-v { font-weight: 500; color: var(--dark); text-align: right; }
        .btn-side { display: block; width: 100%; text-align: center; padding: 15px; background: var(--rosedark); color: white; text-decoration: none; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; border-radius: 2px; font-weight: 600; margin-top: 24px; transition: background 0.3s; }
        .btn-side:hover { background: #9e5a4c; }

        @media(max-width:960px){
          .hero-banner { padding: 40px 24px 30px; }
          .hero-wrap { grid-template-columns: 1fr; gap: 30px; }
          .hero-media img { height: 280px; }
          .content-wrap { padding: 45px 24px; grid-template-columns: 1fr; gap: 40px; }
          .sticky-side { position: static; }
          .philosophy-grid { grid-template-columns: 1fr; }
          .stats-banner { grid-template-columns: 1fr 1fr; }
          .loc-grid { grid-template-columns: 1fr; }
          .services-menu { grid-template-columns: 1fr; }
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-banner">
        <div className="hero-wrap">
          <div>
            <div className="tagline">Ärztliche Leitung & Philosophie</div>
            <h1 className="page-h1">Über MedEsthec Zürich</h1>
            <p className="page-lead">
              Willkommen bei MedEsthec — Ihrer Praxis für evidenzbasierte, minimal-invasive ästhetische Medizin in Zürich. Geleitet von <strong>Dipl. Arzt Awad Abuawad</strong> (Allgemeinmedizin FMH), verbinden wir fundiertes medizinisches Fachwissen mit feinem Sinn für natürliche Proportionen und individuelle Harmonie.
            </p>
            <div className="hero-cta">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-book">
                Termin online vereinbaren
              </a>
              <a href="tel:+41442440990" className="btn-call">
                044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-media">
            <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad — Praxisleiter MedEsthec Zürich" />
            <div className="media-tag">
              <strong>Dipl. Arzt Awad Abuawad</strong> · Praxisleitung MedEsthec
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: "var(--cream)" }}>
        <div className="content-wrap">
          <article className="article-sec">
            <h2>Herzlich willkommen bei MedEsthec</h2>
            <p className="prose-text">
              Schönheit ist kein standardisiertes Ideal, sondern der harmonische Ausdruck Ihrer eigenen Persönlichkeit, Vitalität und Lebensfreude. In unserer Praxis in <strong>Zürich Seefeld</strong> und unserem Zweitstandort in <strong>Zürich Altstetten</strong> empfangen wir Sie in einer diskreten, vertrauensvollen Atmosphäre. Mein Anliegen als Arzt ist es, Ihnen zu einem erholten, frischen Aussehen zu verhelfen — ganz ohne operative Eingriffe, ohne Skalpell und ohne die Risiken einer Vollnarkose.
            </p>

            <div className="quote-box">
              «Echte Ästhetik verändert nicht Ihr Gesicht — sie bringt Ihre natürliche Ausstrahlung wieder zur vollen Entfaltung.»
            </div>

            <h2>Ärztliche Leitung: Dipl. Arzt Awad Abuawad</h2>
            <p className="prose-text">
              Als eidgenössisch diplomierter Arzt und Facharzt für Allgemeinmedizin FMH verfügt Dipl. Arzt Awad Abuawad über mehr als 15 Jahre Praxiserfahrung in der Schweizer Grundversorgung und ästhetischen Medizin. Sein fundiertes anatomisches Wissen über die Gesichtsmuskulatur, Nervenbahnen und Gefässstrukturen garantiert Ihnen höchste Behandlungssicherheit bei jeder Injektion und Laseranwendung.
            </p>
            <p className="prose-text">
              Durch kontinuierliche Weiterbildung an anerkannten medizinischen Akademien in der Schweiz und international hält er das Behandlungsspektrum von MedEsthec stets auf dem neuesten Stand der klinischen Forschung. Seine Behandlungsphilosophie ist geprägt von Schweizer Präzision, Empathie und der Überzeugung, dass bei ästhetischen Interventionen weniger oft mehr ist («Baby-Botox» und typgerechter Volumenaufbau).
            </p>

            <div className="stats-banner">
              <div className="stat-card">
                <div className="stat-num">15+</div>
                <div className="stat-label">Jahre Erfahrung</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">2</div>
                <div className="stat-label">Zürcher Standorte</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">100%</div>
                <div className="stat-label">Minimal-invasiv</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">4.9 ★</div>
                <div className="stat-label">Patientenwertung</div>
              </div>
            </div>

            <h2>Unsere Philosophie: 4 Säulen für Ihre Sicherheit</h2>
            <div className="philosophy-grid">
              <div className="philo-item">
                <div className="philo-icon">🌿</div>
                <h3>Natürlichkeit zuerst</h3>
                <p>Kein künstlicher «Frozen Look» und keine übertriebenen Konturen. Wir betonen Ihre individuellen Vorzüge und glätten Falten so dezent, dass Ihr Gesicht frisch und lebendig bleibt.</p>
              </div>
              <div className="philo-item">
                <div className="philo-icon">🔬</div>
                <h3>Medizinische Evidenz</h3>
                <p>Wir verwenden ausnahmslos in der Schweiz zugelassene, klinisch geprüfte Originalpräparate führender Hersteller (wie Botox®, Juvederm®, Restylane® und Neauvia®).</p>
              </div>
              <div className="philo-item">
                <div className="philo-icon">🤝</div>
                <h3>Ehrliche Beratung</h3>
                <p>Vor jedem Eingriff analysieren wir Ihre Wünsche eingehend. Wenn eine Behandlung aus anatomischen Gründen nicht ratsam ist, sprechen wir dies transparent und partnerschaftlich an.</p>
              </div>
              <div className="philo-item">
                <div className="philo-icon">⏱️</div>
                <h3>Ohne Ausfallzeit</h3>
                <p>Unsere Verfahren sind darauf ausgelegt, minimale bis gar keine Ausfallzeiten zu verursachen («Lunchtime Treatments»), damit Sie schnell in Ihren Alltag zurückkehren können.</p>
              </div>
            </div>

            <h2>Zwei Praxisstandorte in Zürich</h2>
            <p className="prose-text">
              Um unseren Patientinnen und Patienten im gesamten Grossraum Zürich kurze Wege zu ermöglichen, praktiziert MedEsthec an zwei erstklassig angebundenen Standorten:
            </p>

            <div className="loc-grid">
              <div className="loc-card">
                <h3>Hauptpraxis Seefeld (Kreis 8)</h3>
                <p><strong>Seefeldstrasse 187, 8008 Zürich</strong></p>
                <p>Ruhige und diskrete Praxisatmosphäre in Seenähe. Ideal erreichbar aus Riesbach, Küsnacht, Zollikon und Zürich City.</p>
                <ul>
                  <li>Tram 2 und 4 (Haltestellen Fröhlichstrasse / Wildbach)</li>
                  <li>S-Bahn Bahnhof Tiefenbrunnen (ca. 4 Gehminuten)</li>
                  <li>Öffentliche Parkplätze (blaue & weisse Zone)</li>
                </ul>
              </div>
              <div className="loc-card">
                <h3>Standort Altstetten (Kreis 9)</h3>
                <p><strong>Badenerstrasse 621, 8048 Zürich</strong></p>
                <p>Modernste Behandlungsräume im boomenden Zürcher Westen. Optimal für Patienten aus Altstetten, Albisrieden, Schlieren und dem Limmattal.</p>
                <ul>
                  <li>Tram 2 (Haltestelle Kappeli)</li>
                  <li>S-Bahn Bahnhof Zürich Altstetten (ca. 5 Gehminuten)</li>
                  <li>Parkhäuser und Parkplätze in unmittelbarer Nähe</li>
                </ul>
              </div>
            </div>

            <h2>Unser Behandlungsspektrum</h2>
            <p className="prose-text">
              Entdecken Sie unsere beliebtesten medizinisch-ästhetischen Leistungen und vereinbaren Sie ein individuelles Beratungsgespräch:
            </p>
            <div className="services-menu">
              <Link href="/behandlungen/botox" className="svc-link">
                <span><strong>Botox Behandlung</strong> — Zornesfalte & Stirn</span>
                <span>ab CHF 250.– →</span>
              </Link>
              <Link href="/behandlungen/hyaluron" className="svc-link">
                <span><strong>Hyaluronsäure</strong> — Lippen & Volumen</span>
                <span>ab CHF 450.– →</span>
              </Link>
              <Link href="/behandlungen/endolifting" className="svc-link">
                <span><strong>Endolifting</strong> — Laser-Straffung ohne OP</span>
                <span>ab CHF 1'400.– →</span>
              </Link>
              <Link href="/behandlungen/prp" className="svc-link">
                <span><strong>PRP Vampir Lifting</strong> — Eigenbluttherapie</span>
                <span>ab CHF 350.– →</span>
              </Link>
              <Link href="/behandlungen/lipolyse" className="svc-link">
                <span><strong>Lipolyse</strong> — Fett-weg-Spritze ohne OP</span>
                <span>ab CHF 300.– →</span>
              </Link>
              <Link href="/behandlungen/mesotherapie" className="svc-link">
                <span><strong>Mesotherapie</strong> — Tiefenhydratation</span>
                <span>CHF 300.– →</span>
              </Link>
            </div>
          </article>

          <aside>
            <div className="sticky-side">
              <div className="side-box">
                <div className="side-title">Praxisdaten & Kontakt</div>
                <div className="fact-row">
                  <span className="fact-k">Praxisleitung</span>
                  <span className="fact-v">Dipl. Arzt Awad Abuawad</span>
                </div>
                <div className="fact-row">
                  <span className="fact-k">Qualifikation</span>
                  <span className="fact-v">Allgemeinmedizin FMH</span>
                </div>
                <div className="fact-row">
                  <span className="fact-k">Telefon</span>
                  <span className="fact-v">044 244 09 90</span>
                </div>
                <div className="fact-row">
                  <span className="fact-k">E-Mail</span>
                  <span className="fact-v">info@med-esthec.ch</span>
                </div>
                <div className="fact-row">
                  <span className="fact-k">Sprechzeiten</span>
                  <span className="fact-v">Mi & Fr 14–18 | Sa 10–18</span>
                </div>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-side">
                  Beratungstermin buchen
                </a>
              </div>

              <div className="side-box" style={{ background: "var(--beige)" }}>
                <div className="side-title">Standort Seefeld</div>
                <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#555" }}>
                  <strong>MedEsthec Zürich</strong><br />
                  Seefeldstrasse 187<br />
                  8008 Zürich (Kreis 8)<br /><br />
                  📞 044 244 09 90<br />
                  🚋 Tram 2, 4 (Fröhlichstrasse / Wildbach)<br />
                  🚆 Bahnhof Tiefenbrunnen
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}
