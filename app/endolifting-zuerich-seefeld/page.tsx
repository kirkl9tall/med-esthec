"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function EndoliftingSeefeldPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Was ist Endolifting und wie funktioniert das Verfahren?",
      a: "Endolifting (auch bekannt als Endolift) ist eine innovative, minimal-invasive Laserbehandlung zur Hautstraffung und Konturierung. Dabei wird eine haarfeine, sterile Laser-Mikroglasfaser (200 bis 300 µm dünn) direkt unter die Haut in das subkutane Bindegewebe eingeführt. Die Laserenergie schmilzt gezielt kleinste Fettpolster ein (z.B. am Doppelkinn) und stimuliert durch Tiefenwärme die sofortige Retraktion des Bindegewebes sowie die monatelange Neubildung von Kollagen.",
    },
    {
      q: "Welche Areale können mit Endolifting im Seefeld behandelt werden?",
      a: "Hauptindikationen sind das Doppelkinn, eine erschlaffte Halspartie («Truthahnhals»), eine unscharfe Jawline sowie hängende Wangenbäckchen (Sagging). Das Verfahren kann auch an anderen Körperzonen mit beginnender Gewebeerschlaffung angewendet werden.",
    },
    {
      q: "Was kostet Endolifting in Zürich Seefeld bei MedEsthec?",
      a: "Die Kosten für Endolifting beginnen ab CHF 1'400.– für ein isoliertes Areal wie das Doppelkinn. Kombinationsbehandlungen (Doppelkinn + Jawline + Hals) liegen je nach Befund zwischen CHF 1'800.– und CHF 2'400.–. Die Voruntersuchung, lokale Betäubung und alle Kontrolltermine sind im Preis inbegriffen.",
    },
    {
      q: "Hinterlässt Endolifting Narben und wie lange ist die Ausfallzeit?",
      a: "Endolifting hinterlässt keinerlei Narben und erfordert keine Schnitte. Die Mikro-Glasfaser wird durch winzige Einstiche eingebracht, die nach wenigen Tagen unsichtbar verheilen. Die Ausfallzeit ist minimal: Die meisten Patientinnen und Patienten sind nach 1 bis 3 Tagen wieder voll gesellschaftsfähig. Leichte Schwellungen und ein dezentes Spannungsgefühl klingen rasch ab.",
    },
    {
      q: "Wann sind die Ergebnisse von Endolifting sichtbar?",
      a: "Ein erster Straffungseffekt ist bereits unmittelbar nach dem Eingriff spürbar. Das volle Endergebnis entfaltet sich schrittweise über einen Zeitraum von 3 bis 6 Monaten, da die biologische Kollagenneogenese und Elastinneubildung nachhaltig aktiviert werden. Das Resultat hält in der Regel 2 bis 3 Jahre an.",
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
              <span>Endolifting Zürich Seefeld</span>
            </nav>
            <div className="tag-badge">Signatur-Verfahren · Seefeld Kreis 8</div>
            <h1 className="main-h1">Endolifting in Zürich Seefeld — Laser Hautstraffung ohne OP</h1>
            <p className="lead-text">
              Gezielte Gewebestraffung und Fettauflösung an Doppelkinn, Hals und Jawline ohne Skalpell: In unserer Praxis an der Seefeldstrasse 187 führt Dipl. Arzt Awad Abuawad das innovative Endolifting mit haarfeinen Diodenlaser-Mikrofasern durch. Maximaler Straffungseffekt bei minimaler Ausfallzeit.
            </p>
            <div className="hero-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Beratungstermin vereinbaren
              </a>
              <a href="tel:0442440990" className="btn-secondary">
                ☎ 044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img src="/endolifting.webp" alt="Endolifting Laserstraffung Zürich Seefeld bei MedEsthec" className="hero-img" />
          </div>
        </div>
      </section>

      <main className="main-container">
        <div>
          <h2 className="section-title">Minimal-invasive Laserstraffung: Die moderne Alternative zum Skalpell</h2>
          <p className="content-p">
            Mit fortschreitendem Alter erschlafft das subkutane Bindegewebe (SMAS) insbesondere an der Kinn-Kiefer-Linie und am Hals. Viele Patientinnen und Patienten wünschen sich eine klare Konturierung und Beseitigung eines störenden Doppelkinns, scheuen jedoch die Risiken, Narben und Ausfallzeiten eines operativen chirurgischen Facelifts oder Halsliftings.
          </p>
          <p className="content-p">
            <strong>Endolifting bei MedEsthec im Zürcher Seefeld (Seefeldstrasse 187, 8008 Zürich)</strong> schliesst die Lücke zwischen sanften Injektionen und der klassischen Schönheitschirurgie. Über eine extrem dünne, sterile Glasfaser (200 bis 300 Mikrometer, kaum dicker als ein menschliches Haar) wird gezielte Laserenergie direkt in das Unterhautgewebe geleitet. Die Wellenlänge besitzt eine spezifische Affinität zu Wasser und Fett: Überflüssige Fettzellen werden selektiv eingeschmolzen, während gleichzeitig eine thermische Straffung (Skin Retraction) der Bindegewebssepten und eine intensive Neubildung körpereigenen Kollagens einsetzen.
          </p>

          <h2 className="section-title">Behandlungszonen für Endolifting in unserer Seefeld-Praxis</h2>
          <p className="content-p">
            Das Verfahren zeichnet sich durch seine punktgenaue Anwendbarkeit in sensiblen Gesichtszonen aus:
          </p>

          <div className="zones-grid">
            <div className="zone-card">
              <h3>Doppelkinn (Submentalbereich)</h3>
              <p>Einschmelzung lokaler Fettdepots unter dem Kinn bei gleichzeitiger Straffung der darüberliegenden Haut. Verhindert das gefürchtete «Durchhängen» nach reiner Fettentfernung. Ab CHF 1'400.–.</p>
            </div>
            <div className="zone-card">
              <h3>Jawline & Konturierung</h3>
              <p>Rückgewinnung einer messerscharfen, jugendlich definierten Unterkieferkante. Hängende Bäckchen werden sanft gestrafft und die Gesichtssilhouette deutlich verjüngt.</p>
            </div>
            <div className="zone-card">
              <h3>Halsstraffung (Neck Tightening)</h3>
              <p>Glättung von feiner Knitterhaut, Längsfalten und beginnender Hauterschlaffung am Hals. Regeneriert die elastischen Fasern des Bindegewebes nachhaltig.</p>
            </div>
            <div className="zone-card">
              <h3>Untere Gesichtshälfte</h3>
              <p>Harmonische Ganzheitsbehandlung von Marionettenfalten, Wangenerschlaffung und Kinnbereich in einer einzigen ambulanten Sitzung.</p>
            </div>
          </div>

          <div className="doctor-card">
            <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad Endolifting Spezialist Zürich" className="doctor-avatar" />
            <div className="doctor-info">
              <h4>Dipl. Arzt Awad Abuawad</h4>
              <div className="role">Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin</div>
              <p>
                «Endolifting ist eines der wirkungsvollsten Verfahren der modernen ästhetischen Medizin: Wir erzielen bemerkenswerte Straffungsergebnisse ohne einen einzigen Hautschnitt, ohne Skalpell und unter reiner Lokalanästhesie.»
              </p>
            </div>
          </div>

          <h2 className="section-title">Behandlungsablauf bei MedEsthec Seefeld</h2>
          <div className="steps-list">
            <div className="step-row">
              <div className="step-num">01</div>
              <div className="step-body">
                <h4>Vorbereitung & Lokalanästhesie</h4>
                <p>Eingehende Untersuchung der Gewebestruktur und Markierung der Vektoren. Das Behandlungsareal wird mit einer sanften Tumeszenz-Lokalanästhesie vollkommen schmerzfrei betäubt.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">02</div>
              <div className="step-body">
                <h4>Mikro-Laserfaser Einführung</h4>
                <p>Über minimale mikrofeine Einstichstellen wird die flexible Glasfaser fächerförmig im Unterhautgewebe geführt. Sie spüren lediglich eine leichte, angenehme Tiefenwärme.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">03</div>
              <div className="step-body">
                <h4>Simultane Lipolyse & Kollagen-Shrinking</h4>
                <p>Der Laser verflüssigt selektiv störende Fettzellen und stimuliert die elastischen Bindegewebsstränge. Die Haut zieht sich unmittelbar zusammen.</p>
              </div>
            </div>
            <div className="step-row">
              <div className="step-num">04</div>
              <div className="step-body">
                <h4>Nachsorge & Langzeiteffekt</h4>
                <p>Kein Verband notwendig, lediglich sanfte Kühlung. Nach 1 bis 3 Tagen können Sie Ihren Alltag wieder aufnehmen. Der Straffungsprozess intensiviert sich über 3 bis 6 Monate.</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Häufige Fragen zu Endolifting in Zürich Seefeld (FAQ)</h2>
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
              <span className="fact-label">Preise Doppelkinn</span>
              <span className="fact-val">ab CHF 1'400.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Preise Jawline & Hals</span>
              <span className="fact-val">ab CHF 1'800.–</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Behandlungsdauer</span>
              <span className="fact-val">45 – 60 Minuten</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Narkose</span>
              <span className="fact-val">Lokalanästhesie (keine Vollnarkose)</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Ausfallzeit</span>
              <span className="fact-val">ca. 1 – 3 Tage</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Haltbarkeit</span>
              <span className="fact-val">2 bis 3 Jahre</span>
            </div>

            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sb-cta-btn">
              Beratung im Seefeld buchen
            </a>
          </div>

          <div className="transit-box">
            <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>
              📍 Anfahrt & Erreichbarkeit Seefeld
            </h4>
            <p style={{ marginBottom: 10 }}>
              <strong>ÖV-Verbindungen:</strong><br />
              • Tram 2 und 4 (Haltestellen <em>Wildbach</em> oder <em>Fröhlichstrasse</em>, ca. 150m Gehweg)<br />
              • S-Bahn Linien S6, S16 (Bahnhof <em>Zürich Tiefenbrunnen</em>, 5 Min. Gehweg)
            </p>
            <p>
              <strong>Mit dem Auto:</strong><br />
              Diskrete Anfahrt über die Seefeldstrasse mit Parkmöglichkeiten im Quartier (Kreis 8).
            </p>
          </div>
        </aside>
      </main>

      <Footer lang={lang} />
    </>
  );
}
