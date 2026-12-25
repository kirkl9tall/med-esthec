"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function BotoxAltstettenPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wo genau in Zürich Altstetten wird die Botox-Behandlung durchgeführt?",
      a: "Die Behandlungen finden an der Badenerstrasse 621 in 8048 Zürich statt (in den Räumlichkeiten der Hausarztpraxis Altstetten). Der Standort ist hervorragend angebunden: Tramlinie 2 (Haltestelle Farbhof oder Lindenplatz) sowie Buslinie 31 halten wenige Schritte entfernt.",
    },
    {
      q: "Was kostet Botox am Standort Zürich Altstetten?",
      a: "Die Tarife sind identisch transparent wie an unserem Hauptstandort: 1 Zone (z.B. Zornesfalte) kostet CHF 250.–, 2 Zonen kosten CHF 450.– und 3 Zonen kosten CHF 550.–. Die Masseter-Behandlung gegen Zähneknirschen und zur Gesichtsverschlankung liegt bei CHF 500.–.",
    },
    {
      q: "Wer führt die Injektionen in Altstetten durch?",
      a: "Alle Injektionen werden persönlich durch Dipl. Arzt Awad Abuawad (Facharzt für Allgemeinmedizin FMH mit langjähriger Spezialisierung auf ästhetische Medizin) durchgeführt. Sie geniessen höchste Schweizer Behandlungsstandards und fundierte anatomische Sicherheit.",
    },
    {
      q: "Wie läuft ein Botox-Termin in Altstetten ab?",
      a: "Nach einer kurzen individuellen Beratung und Mimik-Analyse werden die Injektionspunkte sanft desinfiziert und markiert. Die Injektion mit mikrofeinen Nadeln dauert ca. 10 bis 15 Minuten. Sie können direkt danach wieder an Ihren Arbeitsplatz oder nach Hause zurückkehren.",
    },
    {
      q: "Muss ich in Altstetten lange im Voraus buchen?",
      a: "Termine können bequem und rund um die Uhr über unser Online-Buchungssystem reserviert werden. Durch die flexible Praxisorganisation in Altstetten sind oft auch kurzfristige Termine innerhalb weniger Tage verfügbar.",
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
        .transit-box{background:var(--beige);padding:24px;border-radius:4px;border:1px solid var(--border);font-size:13px;line-height:1.7;color:#555;}
        .transit-box strong{color:var(--sage2);}
        .disclaimer-note{font-size:11px;color:#888;font-style:italic;line-height:1.6;margin-top:40px;padding-top:16px;border-top:1px solid var(--border);}

        @media(max-width:960px){
          .hero-sec{padding:48px 24px 32px;}
          .hero-inner{grid-template-columns:1fr;gap:36px;}
          .main-container{padding:48px 24px 70px;grid-template-columns:1fr;gap:48px;}
          .hero-img{height:280px;}
          .zones-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-sec">
        <div className="hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Startseite</Link>
              <span>/</span>
              <Link href="/behandlungen">Behandlungen</Link>
              <span>/</span>
              <span>Botox Zürich Altstetten</span>
            </nav>
            <div className="tag-badge">Kreis 9 · Zürich Altstetten</div>
            <h1 className="main-h1">Botox in Zürich Altstetten — Ärztliche Faltenbehandlung</h1>
            <p className="lead-text">
              Feine Faltenglättung und ästhetische Medizin im Zürcher Westen: An der Badenerstrasse 621 (Kreis 9) behandelt Dipl. Arzt Awad Abuawad mimische Falten (Zornesfalte, Stirn, Krähenfüsse) sowie Zähneknirschen (Masseter) mit Botulinumtoxin. Kurze Wege für Altstetten, Albisrieden und das Limmattal.
            </p>
            <div className="hero-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Termin in Altstetten buchen
              </a>
              <a href="tel:0442440990" className="btn-secondary">
                ☎ 044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img src="/botox.jpeg" alt="Botox Behandlung Zürich Altstetten Badenerstrasse 621" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Professionelle Faltenbehandlung mit Botox in Zürich Altstetten</h2>
          <p className="content-p">
            Für Patientinnen und Patienten aus <strong>Zürich Altstetten, Albisrieden, Schlieren, Dietikon und Zürich-West</strong> bietet MedEsthec eine erstklassige medizinisch-ästhetische Anlaufstelle direkt vor Ort. In den modernen Räumlichkeiten an der <strong>Badenerstrasse 621 (8048 Zürich)</strong> verbindet Dipl. Arzt Awad Abuawad fundierte schulmedizinische Qualifikation mit langjähriger Erfahrung in der minimal-invasiven Ästhetik.
          </p>
          <p className="content-p">
            Botulinumtoxin entspannt gezielt überaktive mimische Gesichtsmuskeln, ohne die natürliche Ausdrucksfähigkeit einzuschränken. Die Behandlung erfordert keine Narkose, hinterlässt keine Narben und ermöglicht eine sofortige Rückkehr in Beruf und Alltag.
          </p>

          <h2 className="section-title">Häufige Behandlungszonen am Standort Altstetten</h2>
          <p className="content-p">
            In unserer Praxis in Altstetten behandeln wir sowohl klassische mimische Falten als auch funktionelle Beschwerden wie Zähneknirschen:
          </p>

          <div className="zones-grid">
            <div className="zone-card">
              <h3>Zornesfalte (Glabella)</h3>
              <p>Entspannung der senkrechten Konzentrationsfalten zwischen den Augenbrauen. Schafft einen gelösten, sympathischen Blick und beugt tiefer Furchenbildung vor. Ab CHF 250.–.</p>
            </div>
            <div className="zone-card">
              <h3>Stirnfalten</h3>
              <p>Sanfte Glättung von horizontalen Sorgen- und Denkfalten auf der Stirn. Mikrodosierte Injektionen garantieren ein frisches Ergebnis bei voller Augenbrauen-Beweglichkeit.</p>
            </div>
            <div className="zone-card">
              <h3>Krähenfüsse</h3>
              <p>Gezielte Milderung feiner Lachfalten an den seitlichen Augenrändern. Lässt den Blick strahlend und jugendlich wirken, ohne das natürliche Lächeln zu verfälschen.</p>
            </div>
            <div className="zone-card">
              <h3>Masseter & Zähneknirschen</h3>
              <p>Therapeutische und ästhetische Behandlung des Kiefermuskels (Bruxismus). Lindert nächtliches Zähneknirschen und verschlankt eine markante, eckige Unterkieferkontur.</p>
            </div>
          </div>

          <div className="doctor-card">
            <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad Ästhetische Medizin Altstetten" className="doctor-avatar" />
            <div className="doctor-info">
              <h4>Dipl. Arzt Awad Abuawad</h4>
              <div className="role">Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin</div>
              <p>
                «Mit unserem Praxisstandort an der Badenerstrasse 621 in Altstetten bringen wir höchste Behandlungsqualität und diskrete ästhetische Medizin direkt zu unseren Patienten im Zürcher Westen.»
              </p>
            </div>
          </div>

          <h2 className="section-title">Ihr Behandlungsablauf in Zürich Altstetten</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Persönliche Erstberatung</h4>
                <p>Eingehendes Gespräch über Ihre Behandlungsziele, genaue Beurteilung Ihrer mimischen Muskelanatomie und transparente Kostenaufklärung.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Präzise Kennzeichnung</h4>
                <p>Exakte Festlegung der Mikro-Injektionspunkte bei aktiver Gesichtsmimik zur Gewährleistung maximaler Symmetrie.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Schmerzarme Injektion</h4>
                <p>Verabreichung von hochreinem Botulinumtoxin A mit mikrofeinen Kanülen. Die Injektion dauert nur 10 bis 15 Minuten.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Nachkontrolle nach 14 Tagen</h4>
                <p>Überprüfung des Behandlungserfolgs nach Entfaltung der vollen Muskelentspannung. Eine Feinabstimmung ist bei Bedarf inklusive.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufige Fragen zu Botox in Zürich Altstetten (FAQ)</h2>
          <div className="faq-block">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={faq.q}>
                  <button className="faq-btn" onClick={() => setOpenFaq(isOpen ? null : idx)}>
                    <span>{faq.q}</span>
                    <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="faq-body">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="disclaimer-note">
            Ärztlicher Hinweis: Jede Behandlung erfolgt gemäss Schweizer Heilmittelgesetzgebung erst nach eingehender persönlicher Aufklärung, Anamnese und Indikationsstellung durch den behandelnden Arzt Dipl. Arzt Awad Abuawad.
          </p>
        </div>

        <aside className="sidebar">
          <div className="sb-box">
            <h3 className="sb-title">Behandlungsüberblick</h3>
            <div className="fact-row">
              <span className="fact-label">Standort</span>
              <span className="fact-val">Badenerstrasse 621, 8048 Zürich</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Facharzt</span>
              <span className="fact-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Preise 1 Zone</span>
              <span className="fact-val">ab CHF 250.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Preise 2 Zonen</span>
              <span className="fact-val">ab CHF 450.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Dauer</span>
              <span className="fact-val">15 – 25 Minuten</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Ausfallzeit</span>
              <span className="fact-val">Keine</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Wirkungseintritt</span>
              <span className="fact-val">Nach 3 – 5 Tagen</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Wirkungsdauer</span>
              <span className="fact-val">4 – 6 Monate</span>
            </div>

            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
              Termin in Altstetten buchen
            </a>
          </div>

          <div className="transit-box">
            <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>
              📍 Anfahrt Badenerstrasse 621
            </h4>
            <p style={{ marginBottom: 10 }}>
              <strong>Mit den öffentlichen Verkehrsmitteln:</strong><br />
              • Tram 2: Haltestelle <em>Farbhof</em> oder <em>Lindenplatz</em> (nur 1–2 Min. Gehdistanz)<br />
              • Bus 31: Haltestelle <em>Micafil</em> oder <em>Farbhof</em><br />
              • S-Bahn: Bahnhof <em>Zürich Altstetten</em> (ca. 7 Min. mit Bus oder Tram)
            </p>
            <p>
              <strong>Mit dem Auto:</strong><br />
              Direkte Zufahrt über die Badenerstrasse mit öffentlichen Parkplätzen im Umkreis.
            </p>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
