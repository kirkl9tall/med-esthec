"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

const ALL_TREATMENTS = [
  { slug: "beratung", name: { de: "Beratungsgespräch", en: "Consultation" } },
  { slug: "hyaluron", name: { de: "Hyaluronsäure / Filler", en: "Hyaluronic Acid / Filler" } },
  { slug: "botox", name: { de: "Botulinumtoxin / Botox®", en: "Botulinum Toxin / Botox®" } },
  { slug: "endolifting", name: { de: "Endolifting", en: "Endolifting" } },
  { slug: "secretpro", name: { de: "SecretPro — RF-Microneedling & CO₂", en: "SecretPro — RF-Microneedling & CO₂" } },
  { slug: "sculptra", name: { de: "Sculptra® / Biostimulatoren", en: "Sculptra® / Biostimulators" } },
  { slug: "biorevitalisierung", name: { de: "Biorevitalisierung / Skinbooster", en: "Biorevitalisation / Skinbooster" } },
  { slug: "mesotherapie", name: { de: "Mesotherapie", en: "Mesotherapy" } },
  { slug: "prp", name: { de: "PRP Eigenbluttherapie", en: "PRP Platelet-Rich Plasma" } },
  { slug: "lipolyse", name: { de: "Lipolyse / Fett-weg-Spritze", en: "Lipolysis / Fat Dissolving" } },
  { slug: "haarentfernung", name: { de: "Laser-Haarentfernung", en: "Laser Hair Removal" } },
  { slug: "hylase", name: { de: "Hylase — Filler-Korrektur", en: "Hylase — Filler Correction" } },
];

export default function EndoliftingPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const zones = [
    {
      title: "Doppelkinn & Submentalbereich",
      desc: "Gezieltes Einschmelzen hartnäckiger Fettpolster unter dem Kinn bei gleichzeitiger Straffung des Hautmantels. Verhindert das gefürchtete Absacken der Haut nach reiner Fettreduktion.",
      price: "ab CHF 1'500.–"
    },
    {
      title: "Jawline & Unterkieferkontur",
      desc: "Schärfung der Kinn-Kiefer-Linie und Anhebung beginnender Hängebäckchen («Jowls») für ein markantes, jugendliches Profil ohne künstliche Füllstoffe.",
      price: "ab CHF 1'500.–"
    },
    {
      title: "Hals & Dekolleté (Platysma)",
      desc: "Effektive Glättung von Querfalten am Hals und Festigung erschlaffter Hautstrukturen. Ideale Alternative zum chirurgischen Halslift.",
      price: "ab CHF 1'500.–"
    },
    {
      title: "Unterlider & Tränensäcke",
      desc: "Schonende Schrumpfung von vorderen Fettpölsterchen und Glättung von feiner Knitterhaut unter den Augen ohne Skalpell.",
      price: "ab CHF 1'400.–"
    },
    {
      title: "Full Face & Neck Kombination",
      desc: "Ganzheitliche Verjüngung: Wangenbereich, Marionettenfalten, Jawline, Kinn und oberer Hals in einer einzigen Sitzung.",
      price: "CHF 2'200.–"
    },
  ];

  const faqs = [
    {
      q: "Was ist Endolifting und wie funktioniert das Verfahren?",
      a: "Endolifting (auch als Endolift bekannt) ist eine innovative, minimal-invasive Laserbehandlung zur internen Gewebestraffung. Eine mikroskopisch dünne Laserfaser (so dünn wie ein Haar) wird schmerzfrei unter die Haut eingeführt. Die Laserenergie schmilzt selektiv überschüssiges Fettgewebe und stimuliert die körpereigene Kollagen- und Elastinbildung nachhaltig von innen.",
    },
    {
      q: "Was kostet Endolifting in Zürich bei MedEsthec?",
      a: "Die Kosten für Endolifting bei MedEsthec beginnen ab CHF 1'400.– für kleinere Zonen (z.B. Tränensäcke). Eine gezielte Doppelkinn- und Unterkieferstraffung kostet ca. CHF 1'500.–, eine Kombination aus Wangen, Kinn und Hals CHF 1'900.– und ein Full Face Endolifting CHF 2'200.–.",
    },
    {
      q: "Ist die Behandlung schmerzhaft und welche Anästhesie wird angewendet?",
      a: "Die Behandlung erfolgt vollkommen ambulant unter schonender lokaler Betäubung (Tumeszenzanästhesie). Sie verspüren lediglich ein leichtes Wärme- oder Druckgefühl, aber keine Schmerzen. Eine Vollnarkose ist nicht erforderlich.",
    },
    {
      q: "Gibt es sichtbare Narben oder Ausfallzeiten?",
      a: "Nein. Da die haardünne Laserfaser ohne Skalpellschnitte direkt durch minimale Einstichstellen eingebracht wird, entstehen keine sichtbaren Narben. Leichte Schwellungen oder Blutergüsse klingen meist innerhalb von 2 bis 5 Tagen ab. Die meisten Patienten sind nach 1 bis 2 Tagen wieder voll gesellschaftsfähig.",
    },
    {
      q: "Wann sind die Ergebnisse sichtbar und wie lange halten sie an?",
      a: "Ein erster Straffungseffekt ist oft sofort nach dem Eingriff sichtbar. Das eigentliche Endergebnis entfaltet sich über 3 bis 6 Monate, während der Körper intensiv neues Kollagen bildet. Die Ergebnisse sind langanhaltend und bleiben in der Regel 2 bis 3 Jahre oder länger stabil.",
    },
    {
      q: "Für wen ist Endolifting besonders geeignet?",
      a: "Endolifting eignet sich ideal für Patientinnen und Patienten mit beginnender bis fortgeschrittener Gewebeerschlaffung an Kinn, Hals («Truthahnhals»), Jawline, Hängebäckchen oder Tränensäcken, die eine effektive Straffung ohne chirurgisches Facelift wünschen.",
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
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;line-height:1.7;}
        
        .hero-banner{background:var(--beige);padding:60px 80px 45px;border-bottom:1px solid var(--border);}
        .hero-wrap{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1.2fr 0.8fr;gap:60px;align-items:center;}
        .back-nav{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:0.1em;color:var(--muted);text-decoration:none;margin-bottom:20px;text-transform:uppercase;}
        .back-nav:hover{color:var(--rosedark);}
        .tagline{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);display:flex;align-items:center;gap:10px;margin-bottom:14px;font-weight:600;}
        .tagline::before{content:'';width:28px;height:1px;background:var(--rosedark);}
        .page-h1{font-family:var(--font-dm-serif),serif;font-size:clamp(32px,3.8vw,54px);color:var(--sage2);line-height:1.15;margin-bottom:18px;}
        .page-subtitle{font-size:16px;color:#555;line-height:1.75;margin-bottom:24px;}
        .hero-badges{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px;}
        .badge-pill{background:white;border:1px solid var(--border);padding:6px 14px;border-radius:20px;font-size:12px;color:var(--sage2);font-weight:500;}
        .hero-cta{display:flex;gap:14px;flex-wrap:wrap;}
        .btn-book{display:inline-block;padding:14px 28px;background:var(--sage);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:background 0.3s;}
        .btn-book:hover{background:var(--sage2);}
        .btn-call{display:inline-block;padding:13px 24px;border:1px solid var(--rosedark);color:var(--rosedark);text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:500;transition:all 0.3s;}
        .btn-call:hover{background:var(--rosedark);color:white;}
        
        .hero-media{border-radius:4px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,0.08);position:relative;}
        .hero-media img{width:100%;height:400px;object-fit:cover;display:block;}
        .media-badge{position:absolute;bottom:16px;left:16px;background:rgba(255,255,255,0.94);padding:10px 16px;border-radius:4px;font-size:12px;color:var(--dark);backdrop-filter:blur(4px);border:1px solid var(--border);}
        
        .layout-grid{max-width:1280px;margin:0 auto;padding:70px 80px 100px;display:grid;grid-template-columns:1.4fr 0.8fr;gap:70px;}
        .main-article h2{font-family:var(--font-dm-serif),serif;font-size:27px;color:var(--sage2);margin:42px 0 16px;line-height:1.25;}
        .main-article h2:first-of-type{margin-top:0;}
        .lead-p{font-size:16px;line-height:1.9;color:#4a4a4a;margin-bottom:24px;}
        .prose-p{font-size:15px;line-height:1.85;color:#4a4a4a;margin-bottom:20px;}

        .zones-container{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .zone-item{background:white;padding:22px;border:1px solid var(--border);border-radius:4px;border-top:3px solid var(--rosedark);}
        .zone-item h3{margin:0 0 8px;font-size:18px;font-family:var(--font-dm-serif),serif;color:var(--sage2);}
        .zone-desc{font-size:13px;color:#555;line-height:1.65;margin-bottom:12px;}
        .zone-fee{font-size:12px;font-weight:600;color:var(--rosedark);}

        .steps-flow{display:grid;grid-template-columns:repeat(4, 1fr);gap:16px;margin:28px 0 36px;}
        .step-box{background:white;border:1px solid var(--border);padding:20px;border-radius:4px;text-align:left;}
        .step-nr{font-family:var(--font-dm-serif),serif;font-size:26px;color:var(--rosedark);margin-bottom:6px;}
        .step-box h4{font-size:14px;font-weight:600;color:var(--sage2);margin-bottom:6px;}
        .step-box p{font-size:12px;color:#666;line-height:1.6;}

        .pricing-table{width:100%;border-collapse:collapse;background:white;border:1px solid var(--border);border-radius:4px;overflow:hidden;margin:24px 0 36px;}
        .pricing-table th{background:var(--beige);padding:14px 18px;text-align:left;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:var(--sage2);border-bottom:1px solid var(--border);}
        .pricing-table td{padding:14px 18px;border-bottom:1px solid var(--border);font-size:14px;}
        .pricing-table .price-col{font-weight:600;color:var(--rosedark);text-align:right;}

        .faq-card{background:white;border:1px solid var(--border);margin-bottom:10px;border-radius:3px;overflow:hidden;}
        .faq-head{width:100%;text-align:left;padding:18px 22px;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-dm-serif),serif;font-size:17px;color:var(--sage2);}
        .faq-sign{font-size:20px;color:var(--rosedark);transition:transform 0.2s;}
        .faq-answer{padding:0 22px 20px;font-size:14px;color:#555;line-height:1.8;}

        .sticky-side{position:sticky;top:90px;}
        .side-card{background:white;border:1px solid var(--border);padding:30px 26px;border-radius:4px;margin-bottom:26px;}
        .side-title{font-family:var(--font-dm-serif),serif;font-size:21px;color:var(--sage2);margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid var(--border);}
        .data-row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px dashed var(--border);font-size:13px;}
        .data-key{color:var(--muted);font-size:12px;text-transform:uppercase;}
        .data-val{font-weight:500;color:var(--dark);text-align:right;}
        .btn-side-book{display:block;width:100%;text-align:center;padding:15px;background:var(--rosedark);color:white;text-decoration:none;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;font-weight:600;margin-top:24px;transition:background 0.3s;}
        .btn-side-book:hover{background:#9e5a4c;}
        .side-note{font-size:11px;color:var(--muted);text-align:center;margin-top:10px;}

        .loc-box{background:var(--beige);border:1px solid var(--border);padding:24px;border-radius:4px;margin-top:20px;}
        .loc-box h4{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:10px;}
        .loc-box p{font-size:13px;color:#555;line-height:1.6;margin-bottom:8px;}

        @media(max-width:960px){
          .hero-banner{padding:40px 24px 30px;}
          .hero-wrap{grid-template-columns:1fr;gap:30px;}
          .hero-media img{height:280px;}
          .layout-grid{padding:45px 24px;grid-template-columns:1fr;gap:40px;}
          .sticky-side{position:static;}
          .zones-container{grid-template-columns:1fr;}
          .steps-flow{grid-template-columns:1fr 1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <section className="hero-banner">
        <div className="hero-wrap">
          <div>
            <Link href="/behandlungen" className="back-nav">← Alle Behandlungen</Link>
            <div className="tagline">Minimal-invasive Laserstraffung Zürich Seefeld</div>
            <h1 className="page-h1">Endolifting in Zürich</h1>
            <p className="page-subtitle">
              Gezielte Gewebestraffung und Fettreduktion ohne OP, ohne Skalpell und ohne Narben. 
              Subdermale Lasertechnologie bei MedEsthec an der Seefeldstrasse 187 — durchgeführt von <strong>Dipl. Arzt Awad Abuawad</strong> für definierte Konturen an Kinn, Jawline und Hals.
            </p>
            <div className="hero-badges">
              <span className="badge-pill">✓ Keine sichtbaren Narben</span>
              <span className="badge-pill">✓ Örtliche Betäubung (Keine Vollnarkose)</span>
              <span className="badge-pill">✓ Doppelkinn & Jawline ab CHF 1'400.–</span>
              <span className="badge-pill">✓ Dauerhafte Resultate (2–3+ Jahre)</span>
            </div>
            <div className="hero-cta">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-book">Termin online buchen</a>
              <a href="tel:+41442440990" className="btn-call">044 244 09 90</a>
            </div>
          </div>
          <div className="hero-media">
            <img src="/endolifting.webp" alt="Endolifting Zürich Laserstraffung — MedEsthec" />
            <div className="media-badge">
              <strong>Subdermaler Laser</strong> · MedEsthec Zürich Seefeld
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: "var(--cream)" }}>
        <div className="layout-grid">
          <article className="main-article">
            <h2>Was ist Endolifting und wie funktioniert die Laser-Hautstraffung?</h2>
            <p className="lead-p">
              Endolifting (in der internationalen Fachliteratur auch als <em>Endolift</em> bekannt) repräsentiert einen der bedeutendsten technologischen Durchbrüche in der modernen ästhetischen Medizin. Während herkömmliche Straffungsverfahren entweder invasive chirurgische Skalpellschnitte (wie beim Facelift oder Halslift) erfordern oder von aussen durch die Epidermis einwirken, setzt Endolifting direkt in den tiefen Gewebeschichten an.
            </p>
            <p className="prose-p">
              Über eine mikroskopisch feine, flexible Lichtleitfaser (Durchmesser von lediglich 200 bis 300 Mikrometern — so dünn wie ein menschliches Haar) wird hochenergetisches Diodenlaserlicht (Wellenlänge 1470 nm) unmittelbar in das subkutane Fett- und Bindegewebe geleitet. Diese spezifische Wellenlänge besitzt eine zweifache Selektivität:
            </p>
            <ul style={{ paddingLeft: "24px", marginBottom: "24px", fontSize: "14px", lineHeight: "1.8", color: "#4a4a4a" }}>
              <li><strong>Selektive Lipolyse:</strong> Das Laserlicht schmilzt gezielt lokalisierte Fettzellmembranen ein (z. B. am Doppelkinn oder an den Wangen). Das verflüssigte Fett wird in den Folgewochen auf natürlichem Weg über das lymphatische System abgebaut.</li>
              <li><strong>Sofortige Gewebekontraktion & Kollagenneogenese:</strong> Die thermische Energie führt zu einer sofortigen Verkürzung der kollagenen Fasern (Shrinking-Effekt). Gleichzeitig werden die Fibroblasten massiv angeregt, in den folgenden 3 bis 6 Monaten neues, elastisches Kollagen Typ I aufzubauen.</li>
            </ul>

            <h2>Behandlungszonen im Detail</h2>
            <p className="prose-p">
              Endolifting eignet sich ideal für Problemzonen, an denen Hauterschlaffung und überflüssige Fettdepots gemeinsam auftreten:
            </p>

            <div className="zones-container">
              {zones.map((z, idx) => (
                <div className="zone-item" key={idx}>
                  <h3>{z.title}</h3>
                  <p className="zone-desc">{z.desc}</p>
                  <div className="zone-fee">{z.price}</div>
                </div>
              ))}
            </div>

            <h2>Behandlungsablauf bei MedEsthec Zürich</h2>
            <div className="steps-flow">
              <div className="step-box">
                <div className="step-nr">01</div>
                <h4>Analyse</h4>
                <p>Eingehende ärztliche Untersuchung der Hautelastizität und Bestimmung der optimalen Vektoren.</p>
              </div>
              <div className="step-box">
                <div className="step-nr">02</div>
                <h4>Betäubung</h4>
                <p>Schmerzfreie lokale Tumeszenzanästhesie. Vollkommen ohne Narkose und ohne stationären Aufenthalt.</p>
              </div>
              <div className="step-box">
                <div className="step-nr">03</div>
                <h4>Laserapplikation</h4>
                <p>Einführung der Mikroglasfaser. Präzise Abgabe der Laserimpulse im Subkutangewebe (ca. 45–75 Min.).</p>
              </div>
              <div className="step-box">
                <div className="step-nr">04</div>
                <h4>Erholung</h4>
                <p>Diskreter Kompressionsverband für 24 Stunden. Schnelle Rückkehr in den normalen Gesellschaftsalltag.</p>
              </div>
            </div>

            <h2>Vorteile gegenüber einem chirurgischen Facelift</h2>
            <p className="prose-p">
              Im Vergleich zu einem klassischen operativen Facelifting bietet das Endolifting entscheidende medizinische Vorzüge:
            </p>
            <ul style={{ paddingLeft: "24px", marginBottom: "24px", fontSize: "14px", lineHeight: "1.8", color: "#4a4a4a" }}>
              <li><strong>Keine Schnitte & keine Narben:</strong> Die Faser wird durch winzige Mikroeinstiche eingeführt, die vollkommen narbenfrei abheilen.</li>
              <li><strong>Keine Narkoserisiken:</strong> Der Eingriff erfolgt ausschliesslich unter lokaler Betäubung.</li>
              <li><strong>Minimale Ausfallzeit:</strong> Während ein chirurgisches Lifting 2 bis 4 Wochen Rekonvaleszenz erfordert, sind Sie beim Endolifting nach 1 bis 3 Tagen wieder gesellschaftsfähig.</li>
              <li><strong>Natürliche Harmonie:</strong> Das Gesicht wird nicht straff nach hinten gezogen («Windkanal-Effekt»), sondern erlangt seine jugendliche Festigkeit und Dichte von innen heraus zurück.</li>
            </ul>

            <h2>Transparente Preise für Endolifting in Zürich</h2>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Behandlungsbereich</th>
                  <th>Umfang & Details</th>
                  <th style={{ textAlign: "right" }}>Kosten (CHF)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Kleines Areal</strong></td>
                  <td>Tränensäcke ODER Wangen-Feinbereich</td>
                  <td className="price-col">CHF 1'400.–</td>
                </tr>
                <tr>
                  <td><strong>Doppelkinn & Submental</strong></td>
                  <td>Gezielte Fettauflösung + Hautstraffung Unterkinn</td>
                  <td className="price-col">CHF 1'500.–</td>
                </tr>
                <tr>
                  <td><strong>Kombination Kinn, Wangen & Hals</strong></td>
                  <td>Ganzheitliche Konturierung der unteren Gesichtshälfte</td>
                  <td className="price-col">CHF 1'900.–</td>
                </tr>
                <tr>
                  <td><strong>Full Face Endolifting</strong></td>
                  <td>Gesamtes Gesicht inkl. Jawline & oberer Halsbereich</td>
                  <td className="price-col">CHF 2'200.–</td>
                </tr>
              </tbody>
            </table>

            <h2>Häufig gestellte Fragen (FAQ)</h2>
            <div style={{ margin: "28px 0" }}>
              {faqs.map((f, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="faq-card" key={idx}>
                    <button className="faq-head" onClick={() => setOpenFaq(isOpen ? null : idx)}>
                      <span>{f.q}</span>
                      <span className="faq-sign" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{f.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </article>

          <aside>
            <div className="sticky-side">
              <div className="side-card">
                <div className="side-title">Endolifting Fakten</div>
                <div className="data-row">
                  <span className="data-key">Dauer</span>
                  <span className="data-val">60–90 Minuten</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Preise</span>
                  <span className="data-val">ab CHF 1'400.–</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Anästhesie</span>
                  <span className="data-val">Örtliche Betäubung</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Ausfallzeit</span>
                  <span className="data-val">1–3 Tage</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Haltbarkeit</span>
                  <span className="data-val">2–3+ Jahre</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Narben</span>
                  <span className="data-val">Keine</span>
                </div>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-side-book">
                  Beratungstermin buchen
                </a>
                <p className="side-note">Unverbindliche ärztliche Beratung an der Seefeldstrasse 187</p>
              </div>

              <div className="loc-box">
                <h4>Praxis MedEsthec</h4>
                <p><strong>Seefeldstrasse 187, 8008 Zürich</strong></p>
                <p>📞 044 244 09 90<br />✉️ info@med-esthec.ch</p>
                <p>Tram 2 & 4 (Fröhlichstrasse / Wildbach)<br />S-Bahn Tiefenbrunnen</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}
