"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function BotoxSeefeldPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Was kostet eine Botox-Behandlung in Zürich Seefeld bei MedEsthec?",
      a: "Die Kosten für eine Botox-Behandlung in unserer Praxis an der Seefeldstrasse 187 beginnen bei CHF 250.– für eine Zone (z.B. Zornesfalte). Zwei Zonen kosten CHF 450.– und drei Zonen (Stirn, Zornesfalte, Krähenfüsse) CHF 550.–. Eine gezielte Masseter-Behandlung gegen Zähneknirschen oder zur Gesichtsverschlankung liegt bei CHF 500.–.",
    },
    {
      q: "Wie lange hält die Wirkung von Botox an?",
      a: "Die glättende Wirkung setzt nach 3 bis 5 Tagen ein und erreicht nach rund 10 bis 14 Tagen ihr volles Ergebnis. Bei den meisten Patientinnen und Patienten hält der Effekt 4 bis 6 Monate an. Bei regelmässiger Auffrischung entspannt sich die Muskulatur nachhaltig, sodass die Behandlungsabstände oft verlängert werden können.",
    },
    {
      q: "Besteht bei Botox die Gefahr eines unnatürlichen «Frozen Look»?",
      a: "Nein. In unserer Praxis im Zürcher Seefeld verfolgt Dipl. Arzt Awad Abuawad das Prinzip des «Baby-Botox» und der mikrodosierten Präzision: Die natürliche Mimik und Ihre individuelle Ausdruckskraft bleiben vollständig erhalten. Ziel ist ein erholter, frischer Look ohne maskenhafte Starre.",
    },
    {
      q: "Wie erreiche ich die Praxis MedEsthec im Seefeld mit dem ÖV?",
      a: "Die Praxis befindet sich an der Seefeldstrasse 187 in 8008 Zürich. Sie erreichen uns bequem mit den Tramlinien 2 und 4 (Haltestellen Fröhlichstrasse oder Wildbach) sowie über den nahegelegenen Bahnhof Tiefenbrunnen. Für Autofahrer stehen öffentliche Parkplätze in der blauen und weissen Zone des Seefeld-Quartiers zur Verfügung.",
    },
    {
      q: "Gibt es nach der Botox-Injektion Ausfallzeiten?",
      a: "Nein, Sie sind unmittelbar nach der Behandlung wieder gesellschaftsfähig und können Ihren gewohnten Tagesablauf fortsetzen («Lunchtime Treatment»). Leichte Rötungen an den Einstichstellen klingen meist innerhalb von 30 Minuten ab. Auf intensiven Sport, Sauna und Solarium sollte für 24 Stunden verzichtet werden.",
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
              <span>Botox Zürich Seefeld</span>
            </nav>
            <div className="tag-badge">Kreis 8 · Zürich Seefeld</div>
            <h1 className="main-h1">Botox in Zürich Seefeld — Natürliche Faltenbehandlung</h1>
            <p className="lead-text">
              Feine Faltenglättung mit ärztlicher Präzision an der Seefeldstrasse 187: Dipl. Arzt Awad Abuawad behandelt mimische Falten wie Zornesfalten, Stirnlinien, Krähenfüsse und Zähneknirschen (Masseter) mit Botulinumtoxin. Für ein frisches, erholtes Aussehen ohne starren Maskeneffekt.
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
            <img src="/botox.jpeg" alt="Botox Behandlung in Zürich Seefeld bei MedEsthec" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Moderne Faltenunterspritzung mit Botulinumtoxin im Zürcher Seefeld</h2>
          <p className="content-p">
            Mimische Falten entstehen durch die tägliche, wiederkehrende Anspannung der Gesichtsmuskeln. Mit den Jahren verliert die Haut an Elastizität und Kollagendichte, sodass aus temporären Bewegungslinien dauerhafte Falten werden – beispielsweise die typische Zornesfalte zwischen den Augenbrauen oder Querfalten auf der Stirn.
          </p>
          <p className="content-p">
            In unserer ästhetischen Praxis <strong>MedEsthec im Zürcher Seefeld (Seefeldstrasse 187, 8008 Zürich)</strong> setzen wir auf eine fundierte medizinische Indikationsstellung und mikrodosierte Injektionen («Baby-Botox»). Das hochreine Protein Botulinumtoxin A blockiert selektiv die Reizübertragung an den motorischen Endplatten der behandelten Muskelstränge. Der Muskel entspannt sich sanft, die darüberliegende Haut regeneriert sich und glättet sich sichtbar – während Ihre authentische Mimik und Lebendigkeit vollständig erhalten bleiben.
          </p>

          <h2 className="section-title">Behandlungszonen & Indikationen in unserer Seefeld-Praxis</h2>
          <p className="content-p">
            Jedes Gesicht besitzt eine einzigartige Anatomie und Dynamik. Vor jeder Injektion analysiert Dipl. Arzt Awad Abuawad Ihre Muskelzüge im Ruhezustand sowie in Bewegung, um ein massgeschneidertes Behandlungskonzept festzulegen:
          </p>

          <div className="zones-grid">
            <div className="zone-card">
              <h3>Zornesfalte (Glabella)</h3>
              <p>Glättung der senkrechten Falten zwischen den Augenbrauen (Musculus corrugator & procerus). Nimmt dem Gesicht den unfreiwillig gestressten oder strengen Ausdruck. Ab CHF 250.–.</p>
            </div>
            <div className="zone-card">
              <h3>Stirnfalten (Frontalis)</h3>
              <p>Sanfte Harmonisierung horizontaler Stirnfalten. Präzise Dosierung, um ein Absinken der Augenbrauen sicher zu vermeiden und offene, wache Augen zu bewahren.</p>
            </div>
            <div className="zone-card">
              <h3>Krähenfüsse (Augenfalten)</h3>
              <p>Glättung von Lachfältchen an den seitlichen Augenwinkeln (Musculus orbicularis oculi). Verleiht der Augenpartie strahlende Frische, ohne das Lächeln einzuschränken.</p>
            </div>
            <div className="zone-card">
              <h3>Masseter & Bruxismus</h3>
              <p>Gezielte Entspannung des grossen Kaumuskels bei Zähneknirschen und Kieferschmerzen. Führt gleichzeitig zu einer ästhetischen Konturierung und Verschlankung der unteren Gesichtshälfte («Face Slimming»).</p>
            </div>
          </div>

          <div className="doctor-card">
            <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad Praxisleitung MedEsthec Zürich Seefeld" className="doctor-avatar" />
            <div className="doctor-info">
              <h4>Dipl. Arzt Awad Abuawad</h4>
              <div className="role">Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin</div>
              <p>
                «Erfolgreiche ästhetische Behandlungen basieren auf Respekt vor den natürlichen Proportionen. Mein Ziel im Seefeld ist es, Ihnen ein erholtes, frisches Aussehen zu schenken, bei dem niemand errät, dass nachgeholfen wurde.»
              </p>
            </div>
          </div>

          <h2 className="section-title">Der Behandlungsablauf bei MedEsthec Zürich</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Ärztliche Beratung & Mimik-Analyse</h4>
                <p>Besprechung Ihrer persönlichen Wünsche, Erfassung der medizinischen Vorgeschichte und präzise Beurteilung Ihrer individuellen Gesichtsmimik.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Anatomische Markierung</h4>
                <p>Kennzeichnung der exakten Injektionspunkte im Sitzen bei aktiver Mimik (Runzeln, Lachen, Stirnheben), um maximale Symmetrie zu garantieren.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Schmerzarme Mikroinjektion</h4>
                <p>Die Behandlung erfolgt mit ultrafeinen 32G-Nadeln. Der Einstich fühlt sich an wie ein winziger Mückenstich. Die gesamte Prozedur dauert nur etwa 15 bis 20 Minuten.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Verlaufskontrolle nach 14 Tagen</h4>
                <p>Auf Wunsch überprüfen wir das finale Resultat nach 2 Wochen in unserer Praxis im Seefeld und nehmen bei Bedarf eine feine Feinjustierung vor.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufige Fragen zu Botox in Zürich Seefeld (FAQ)</h2>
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
              <span className="fact-label">Preise</span>
              <span className="fact-val">ab CHF 250.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Dauer</span>
              <span className="fact-val">15 – 30 Minuten</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Ausfallzeit</span>
              <span className="fact-val">Keine (Lunchtime)</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Wirkungseintritt</span>
              <span className="fact-val">Nach 3 – 5 Tagen</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Wirkungsdauer</span>
              <span className="fact-val">4 – 6 Monate</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Kontrolltermin</span>
              <span className="fact-val">Nach 14 Tagen inklusive</span>
            </div>

            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
              Termin im Seefeld buchen
            </a>
          </div>

          <div className="transit-box">
            <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>
              📍 Anfahrt & Erreichbarkeit Seefeld
            </h4>
            <p style={{ marginBottom: 10 }}>
              <strong>ÖV-Haltestellen in direkter Nähe:</strong><br />
              • Tram 2 und 4: Haltestelle <em>Fröhlichstrasse</em> oder <em>Wildbach</em> (ca. 2 Min. Gehdistanz)<br />
              • S-Bahn: Bahnhof <em>Zürich Tiefenbrunnen</em> (ca. 5 Min. Gehdistanz)
            </p>
            <p>
              <strong>Mit dem Auto:</strong><br />
              Öffentliche Parkfelder (blaue und weisse Zone) entlang der Seefeldstrasse und in den umliegenden Quartierstrassen von Riesbach / Kreis 8 vorhanden.
            </p>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
