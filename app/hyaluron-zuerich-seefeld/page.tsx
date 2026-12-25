"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function HyaluronSeefeldPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Wie viel kostet Lippen aufspritzen oder Hyaluron in Zürich Seefeld?",
      a: "Die Preise für Hyaluron-Behandlungen bei MedEsthec an der Seefeldstrasse 187 richten sich nach dem benötigten Volumen und dem Behandlungsareal. Ein dezenter Lippenaufbau beginnt ab CHF 350.–. Konturierungen von Wangen, Jawline oder Kinn liegen je nach Milliliter zwischen CHF 450.– und CHF 650.–. Sie erhalten vorab immer einen transparenten Kostenvoranschlag.",
    },
    {
      q: "Ist das Aufspritzen der Lippen oder Wangen schmerzhaft?",
      a: "Dank moderner Techniken ist die Behandlung sehr schmerzarm. Vor der Injektion tragen wir eine hochwirksame Betäubungscreme auf. Zudem enthalten die von uns verwendeten Premium-Hyaluron-Filler bereits ein Lokalanästhetikum (Lidocain), das das Gewebe während der Injektion kontinuierlich betäubt.",
    },
    {
      q: "Wie lange hält Hyaluronsäure im Gewebe an?",
      a: "Je nach Areal, Vernetzungsgrad des Gels und individueller Stoffwechselrate hält Hyaluronsäure im Lippenbereich ca. 6 bis 9 Monate, im Bereich von Jawline und Wangenknochen oft 12 bis 18 Monate. Die Substanz wird vom Körper auf natürliche Weise rückstandslos abgebaut.",
    },
    {
      q: "Was unterscheidet MedEsthec Seefeld von reinen Kosmetikstudios?",
      a: "Bei MedEsthec werden Injektionen ausschliesslich durch approbierte Ärzte (Dipl. Arzt Awad Abuawad) mit fundierter Kenntnis der Gefäss- und Nervenanatomie durchgeführt. Wir verwenden ausschliesslich CE-zertifizierte Schweizer und europäische Premium-Präparate und halten stets das Enzym Hylase zur sofortigen Filler-Auflösung für maximale Patientensicherheit bereit.",
    },
    {
      q: "Wann ist das endgültige Resultat nach der Filler-Injektion sichtbar?",
      a: "Ein sofortiger Volumeneffekt ist direkt nach der Injektion erkennbar. Durch minimale Schwellungen oder Einstichpunkte stabilisiert sich das endgültige, weiche und perfekt integrierte Endergebnis nach ca. 10 bis 14 Tagen. Hierzu bieten wir eine kostenlose Nachkontrolle im Seefeld an.",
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
              <span>Hyaluron Zürich Seefeld</span>
            </nav>
            <div className="tag-badge">Kreis 8 · Zürich Seefeld</div>
            <h1 className="main-h1">Hyaluron & Lippen aufspritzen in Zürich Seefeld</h1>
            <p className="lead-text">
              Harmonische Lippen, definierte Gesichtszüge und strahlende Frische: Dipl. Arzt Awad Abuawad modelliert Lippen, Jawline, Wangenknochen und Nasolabialfalten an der Seefeldstrasse 187 mit zertifizierter Premium-Hyaluronsäure. Ärztliche Präzision für ein vollkommen natürliches Aussehen.
            </p>
            <div className="hero-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Online Termin buchen
              </a>
              <a href="tel:0442440990" className="btn-secondary">
                ☎ 044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img src="/hyaluron.jpg" alt="Hyaluron und Lippenunterspritzung Zürich Seefeld" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Natürliche Lippen & Konturierung mit Premium-Hyaluronsäure im Seefeld</h2>
          <p className="content-p">
            Hyaluronsäure ist ein wesentlicher körpereigener Bestandteil unseres Bindegewebes. Sie besitzt die aussergewöhnliche Eigenschaft, enorme Mengen an Feuchtigkeit zu binden und verleiht junger Haut ihre Spannkraft und Elastizität. Mit zunehmendem Alter verliert das Gesichtsgewebe jedoch kontinuierlich an subkutanem Fettvolumen und Hyalurongehalt. Die Lippen werden schmaler, die Wangenpartie sinkt leicht ab und die Kinn-Kiefer-Linie (Jawline) verliert ihre klare Kontur.
          </p>
          <p className="content-p">
            In unserer Praxis <strong>MedEsthec an der Seefeldstrasse 187 in 8008 Zürich</strong> verwenden wir ausschliesslich hochreine, biokompatible Premium-Gele mit modernster Vernetzungstechnologie. Ziel jeder Injektion ist kein künstliches Aufpumpen, sondern eine massvolle Wiederherstellung verlorener Feuchtigkeit und harmonischer anatomischer Proportionen.
          </p>

          <h2 className="section-title">Unsere Behandlungsschwerpunkte im Zürcher Seefeld</h2>
          <p className="content-p">
            Ob subtile Lippenvergrösserung oder ganzheitliches Mittelgesichts-Contouring – wir passen Konsistenz, Hebekraft und Injektionstechnik des Hyaluron-Gels exakt an Ihre Wünsche an:
          </p>

          <div className="zones-grid">
            <div className="zone-card">
              <h3>Lippen aufspritzen & Kontur</h3>
              <p>Definition des Amorbogens, dezenter Volumenaufbau und intensive Befeuchtung spröder Lippen. Natürliche Formvollendung ohne starren «Duckface»-Effekt. Ab CHF 350.–.</p>
            </div>
            <div className="zone-card">
              <h3>Jawline & Kinnkontur</h3>
              <p>Präzise Straffung und Schärfung der Kieferlinie. Verleiht dem Profil mehr Kontur, kaschiert beginnende Hängebäckchen und schafft einen jugendlich-definierten Übergang zum Hals.</p>
            </div>
            <div className="zone-card">
              <h3>Wangenaufbau & Midface Lift</h3>
              <p>Wiederherstellung von jugendlichem Volumen auf den Wangenknochen. Hebt abgesunkenes Gewebe sanft an und mildert die Nasolabialfalten indirekt und nachhaltig ab.</p>
            </div>
            <div className="zone-card">
              <h3>Nasolabial- & Marionettenfalten</h3>
              <p>Direkte und sanfte Anhebung tiefer Falten zwischen Nase und Mundwinkeln sowie herabgezogener Mundwinkel. Lässt das Gesicht sofort erholter und freundlicher wirken.</p>
            </div>
          </div>

          <div className="doctor-card">
            <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad Experte für Hyaluron im Seefeld Zürich" className="doctor-avatar" />
            <div className="doctor-info">
              <h4>Dipl. Arzt Awad Abuawad</h4>
              <div className="role">Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin</div>
              <p>
                «Hyaluronsäure ist Kunst und fundierte Anatomie zugleich. Durch den Einsatz stumpfer Mikrokanülen vermeiden wir Blutergüsse und schonen sensible Gefässe. Für maximale Sicherheit steht bei uns immer Hylase zur Verfügung.»
              </p>
            </div>
          </div>

          <h2 className="section-title">Behandlungsablauf & Sicherheit bei MedEsthec</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Ärztliche Beratung & Symmetrieanalyse</h4>
                <p>Analyse Ihrer Gesichtszüge, Besprechung der gewünschten Lippen- oder Konturenform und Auswahl des optimalen Hyaluron-Präparats.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Schonende Vorbereitung & Lokalanästhesie</h4>
                <p>Auftragen einer hochwirksamen Betäubungscreme. Alle unsere Premium-Filler enthalten zusätzlich schmerzlinderndes Lidocain für maximalen Komfort.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Präzise Injektion mit Feinstkanülen</h4>
                <p>Schichtweiser, millimetergenauer Volumenaufbau mittels feiner Nadeln oder atraumatischer stumpfer Kanülen zur Minimierung von Gewebetraumata.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Sanfte Modellage & Nachsorge</h4>
                <p>Sanfte Formung des Gels durch den Arzt, beruhigende Kühlung und Verhaltenshinweise für die ersten 24 Stunden. Nachkontrolle nach 14 Tagen.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufige Fragen zu Hyaluron in Zürich Seefeld (FAQ)</h2>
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
              <span className="fact-val">Seefeldstrasse 187, 8008 Zürich</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Facharzt</span>
              <span className="fact-val">Dipl. Arzt Awad Abuawad</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Preise Lippen</span>
              <span className="fact-val">ab CHF 350.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Preise Jawline/Wangen</span>
              <span className="fact-val">ab CHF 450.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Dauer</span>
              <span className="fact-val">30 – 45 Minuten</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Schmerzgrad</span>
              <span className="fact-val">Sehr gering (Betäubung & Lidocain)</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Ergebnis</span>
              <span className="fact-val">Sofort sichtbar, final nach 14 Tagen</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Haltbarkeit</span>
              <span className="fact-val">6 bis 18 Monate</span>
            </div>

            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
              Termin im Seefeld buchen
            </a>
          </div>

          <div className="transit-box">
            <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>
              📍 Anfahrt Seefeldstrasse 187
            </h4>
            <p style={{ marginBottom: 10 }}>
              <strong>Mit den öffentlichen Verkehrsmitteln:</strong><br />
              • Tram 2 & 4: Haltestelle <em>Fröhlichstrasse</em> oder <em>Wildbach</em> (direkt vor der Tür)<br />
              • S-Bahn: Bahnhof <em>Zürich Tiefenbrunnen</em> (ca. 4 Gehminuten)
            </p>
            <p>
              <strong>Mit dem Auto:</strong><br />
              Zahlreiche öffentliche Parkfelder in der blauen und weissen Zone im Seefeld-Quartier (Kreis 8).
            </p>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
