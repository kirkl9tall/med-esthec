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
  { slug: "ivdrip", name: { de: "DR. FIDEM DRIPs", en: "DR. FIDEM DRIPs" } },
  { slug: "haarentfernung", name: { de: "Dauerhafte Laser-Haarentfernung", en: "Permanent Laser Hair Removal" } },
  { slug: "radiofrequenz", name: { de: "Radiofrequenz SECTUM", en: "Radiofrequency SECTUM" } },
  { slug: "zo-skinhealth", name: { de: "ZO® Skin Health", en: "ZO® Skin Health" } },
  { slug: "hylase", name: { de: "Hylase — Filler-Korrektur", en: "Hylase — Filler Correction" } },
];

export default function BotoxTreatmentPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const zones = [
    {
      title: lang === "de" ? "Zornesfalte (Glabella)" : "Frown Lines (Glabella)",
      muscle: "M. corrugator supercilii & M. procerus",
      desc: lang === "de"
        ? "Die vertikalen Falten zwischen den Augenbrauen lassen das Gesicht oft streng, müde oder besorgt wirken. Eine gezielte Injektion entspannt die überaktiven Muskeln und verleiht dem Blick sofortige Offenheit und Freundlichkeit."
        : "Vertical lines between the eyebrows that can make the face look stern or tired. Targeted relaxation softens the look instantly.",
      price: lang === "de" ? "ab CHF 250.– (1 Zone)" : "from CHF 250.– (1 zone)"
    },
    {
      title: lang === "de" ? "Stirnfalten (Denkerfalten)" : "Forehead Lines",
      muscle: "M. frontalis",
      desc: lang === "de"
        ? "Horizontale Linien auf der Stirn entstehen durch häufiges Heben der Augenbrauen. Mit präziser Mikrodosierung («Baby-Botox») glätten wir die Stirnpartie, während Ihre natürliche Augenbrauenbewegung vollkommen intakt bleibt."
        : "Horizontal lines smoothed with micro-dosing to preserve natural eyebrow mobility without any frozen look.",
      price: lang === "de" ? "Kombinierbar (ab CHF 450.–)" : "Combinable (from CHF 450.–)"
    },
    {
      title: lang === "de" ? "Krähenfüsse (Lachfalten)" : "Crow's Feet",
      muscle: "M. orbicularis oculi (pars orbitalis)",
      desc: lang === "de"
        ? "Feine Strahlenfalten an den Schläfen und den äusseren Augenwinkeln. Eine sanfte Behandlung glättet knittrige Haut, ohne das sympathische Strahlen beim herzhaften Lachen zu dämpfen."
        : "Fine lines radiating around the outer eyes. Softened gently while preserving an authentic, warm smile.",
      price: lang === "de" ? "ab CHF 250.– (1 Zone)" : "from CHF 250.– (1 zone)"
    },
    {
      title: lang === "de" ? "Masseter (Bruxismus & Face Slimming)" : "Masseter (Bruxism & Slimming)",
      muscle: "M. masseter",
      desc: lang === "de"
        ? "Ideal bei nächtlichem Zähneknirschen, Kieferschmerzen und Verspannungen. Als willkommener ästhetischer Nebeneffekt verschmälert sich die überentwickelte Kieferpartie («Facial Slimming» / V-Shape)."
        : "Relieves nighttime teeth grinding, jaw tension, and refines the lower face for a softer contour.",
      price: lang === "de" ? "CHF 500.–" : "CHF 500.–"
    },
    {
      title: lang === "de" ? "Bunny Lines & Nasenfalten" : "Bunny Lines",
      muscle: "M. nasalis",
      desc: lang === "de"
        ? "Diagonale Falten auf dem Nasenrücken beim Lachen oder Naserümpfen. Lassen sich mit wenigen gezielten Einheiten rasch und unkompliziert harmonisieren."
        : "Fine diagonal lines on the nasal bridge, quickly resolved with minimal units.",
      price: lang === "de" ? "Zusatzareal / Feinkorrektur" : "Add-on zone"
    },
    {
      title: lang === "de" ? "Gummy Smile & Pflastersteinkinn" : "Gummy Smile & Cobblestone Chin",
      muscle: "M. levator labii superioris & M. mentalis",
      desc: lang === "de"
        ? "Senkt eine zu weit hochgezogene Oberlippe sanft ab, sodass beim Lachen weniger Zahnfleisch sichtbar ist. Am Kinn glättet es unruhige Dellen und Pflasterstein-Strukturen."
        : "Prevents excessive gum exposure when smiling and smooths unregular chin dimpling.",
      price: lang === "de" ? "ab CHF 150.– als Zusatz" : "from CHF 150.– add-on"
    },
    {
      title: lang === "de" ? "Platysma-Bänder (Nefertiti Lift)" : "Nefertiti Neck Lift",
      muscle: "Platysma",
      desc: lang === "de"
        ? "Straffung von vertikalen Halssträngen und Konturierung der Kinn-Kiefer-Linie (Jawline) ohne operativen Eingriff."
        : "Relaxes prominent neck cords and defines the jawline contour non-surgically.",
      price: lang === "de" ? "nach Befund (ab CHF 450.–)" : "from CHF 450.–"
    },
    {
      title: lang === "de" ? "Hyperhidrose (Schwitzen)" : "Hyperhidrosis (Sweating)",
      muscle: "Glandulae sudoriferae (Schweissdrüsen)",
      desc: lang === "de"
        ? "Hocheffiziente Blockade der Schweissdrüsen unter beiden Achseln. Bis zu 95 % Schweissreduktion für 6 bis 12 Monate für ein sorgenfreies Lebensgefühl."
        : "Highly effective sweat reduction in the armpits lasting 6 to 12 months.",
      price: lang === "de" ? "CHF 700.– (beidseits)" : "CHF 700.– (both sides)"
    },
  ];

  const faqs = [
    {
      q: "Wie viel kostet eine Botox-Behandlung in Zürich bei MedEsthec?",
      a: "Die Kosten für Botox bei MedEsthec in Zürich Seefeld beginnen ab CHF 250.– für 1 Zone (z.B. Zornesfalte oder Krähenfüsse). 2 Zonen (z.B. Stirn und Zornesfalte) kosten CHF 450.–, 3 Zonen (Full Face: Stirn, Zornesfalte, Krähenfüsse) CHF 550.–. Eine Masseter-Behandlung gegen Zähneknirschen und zur Gesichtsverschlankung kostet CHF 500.–, eine Hyperhidrose-Behandlung beider Achseln CHF 700.–.",
    },
    {
      q: "Welche Zonen können mit Botox behandelt werden?",
      a: "Häufig behandelte Zonen sind die Glabellafalte (Zornesfalte), Stirnfalten (Denkerfalten), periorbitale Falten (Krähenfüsse), Bunny Lines auf der Nase, Gummy Smile (Zahnfleischlächeln), hängende Mundwinkel, Erdbeerkinn sowie der Masseter-Muskel (Bruxismus/Gesichtsverschmälerung) und das Platysma am Hals.",
    },
    {
      q: "Wann setzt die Wirkung ein und wie lange hält der Effekt an?",
      a: "Erste muskelentspannende Effekte zeigen sich nach 2 bis 4 Tagen. Das maximale, glatte Endergebnis ist nach 10 bis 14 Tagen erreicht. Die Wirkung hält in der Regel 4 bis 6 Monate an. Bei regelmässiger Wiederholung verlängern sich die Intervalle häufig, da die Muskulatur entspannt bleibt.",
    },
    {
      q: "Gibt es nach der Injektion Ausfallzeiten und was muss ich in den ersten Tagen beachten?",
      a: "Es gibt praktisch keine Ausfallzeit («Lunchtime Treatment»). Sie bleiben unmittelbar gesellschaftsfähig. In den ersten 4 Stunden sollten Sie den Kopf aufrecht halten und die Einstichstellen nicht reiben. Für 24 bis 48 Stunden sollte auf intensiven Sport, Sauna, Solarium, heisse Bäder und Alkohol verzichtet werden.",
    },
    {
      q: "Gibt es Kontraindikationen für Botulinumtoxin?",
      a: "Botox darf nicht angewendet werden bei bestehender Schwangerschaft oder in der Stillzeit, bei bekannten neuromuskulären Erkrankungen (z.B. Myasthenia gravis), bei akuten Infektionen oder Entzündungen an den Injektionsstellen sowie bei bekannter Überempfindlichkeit gegen den Wirkstoff.",
    },
    {
      q: "Besteht bei MedEsthec das Risiko eines starren «Frozen Look»?",
      a: "Nein. Praxisleiter Dipl. Arzt Awad Abuawad wendet eine feindosierte Mikro-Injektionstechnik («Baby-Botox») an. Ziel ist eine spürbare Entspannung mimischer Falten bei vollständiger Bewahrung Ihrer natürlichen Lebendigkeit und Mimik.",
    },
    {
      q: "Hilft Botox auch gegen Zähneknirschen (Bruxismus) und übermässiges Schwitzen?",
      a: "Ja. Bei nächtlichem Zähneknirschen und Kieferschmerzen entspannt eine Injektion in den Masseter-Muskel den Kiefer nachhaltig und verschmälert die untere Gesichtskontur. Bei axillärer Hyperhidrose blockiert Botox zuverlässig die Schweissdrüsen für 6 bis 12 Monate.",
    },
    {
      q: "Wo befindet sich die Praxis und wie vereinbare ich einen Termin?",
      a: "MedEsthec befindet sich an der Seefeldstrasse 187 in 8008 Zürich (Kreis 8), erreichbar mit Tram 2 und 4 (Haltestelle Fröhlichstrasse oder Wildbach) oder S-Bahn Tiefenbrunnen. Termine können direkt online über arzt-direkt oder telefonisch unter 044 244 09 90 gebucht werden.",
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
        .main-article h3{font-family:var(--font-dm-serif),serif;font-size:20px;color:var(--sage2);margin:24px 0 10px;}
        .lead-p{font-size:16px;line-height:1.9;color:#4a4a4a;margin-bottom:24px;}
        .prose-p{font-size:15px;line-height:1.85;color:#4a4a4a;margin-bottom:20px;}

        .zones-container{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 36px;}
        .zone-item{background:white;padding:22px;border:1px solid var(--border);border-radius:4px;border-top:3px solid var(--rosedark);}
        .zone-muscle{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:6px;}
        .zone-item h3{margin:0 0 8px;font-size:18px;}
        .zone-desc{font-size:13px;color:#555;line-height:1.65;margin-bottom:12px;}
        .zone-fee{font-size:12px;font-weight:600;color:var(--rosedark);}

        .timeline-card{display:flex;gap:20px;background:white;border:1px solid var(--border);padding:20px;border-radius:4px;margin-bottom:14px;}
        .timeline-day{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--rosedark);min-width:60px;}
        .timeline-content h4{font-size:15px;color:var(--sage2);margin-bottom:4px;font-weight:600;}
        .timeline-content p{font-size:13px;color:#555;line-height:1.65;}

        .dos-donts{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:28px 0 36px;}
        .dos-box{background:#f1f7f1;border:1px solid #cce2cc;padding:22px;border-radius:4px;}
        .donts-box{background:#fdf2f0;border:1px solid #f4cfc8;padding:22px;border-radius:4px;}
        .box-title{font-size:14px;font-weight:600;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.08em;}
        .dos-box .box-title{color:var(--sage2);}
        .donts-box .box-title{color:#a24838;}
        .box-list{list-style:none;}
        .box-list li{font-size:13px;line-height:1.6;margin-bottom:8px;position:relative;padding-left:20px;}
        .dos-box li::before{content:'✓';position:absolute;left:0;color:var(--sage);font-weight:bold;}
        .donts-box li::before{content:'✕';position:absolute;left:0;color:#c04e3c;font-weight:bold;}

        .pricing-table-wrap{margin:28px 0 36px;overflow-x:auto;}
        .pricing-table{width:100%;border-collapse:collapse;background:white;border:1px solid var(--border);border-radius:4px;overflow:hidden;}
        .pricing-table th{background:var(--beige);padding:14px 18px;text-align:left;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:var(--sage2);border-bottom:1px solid var(--border);}
        .pricing-table td{padding:14px 18px;border-bottom:1px solid var(--border);font-size:14px;}
        .pricing-table tr:last-child td{border-bottom:none;}
        .pricing-table .price-col{font-weight:600;color:var(--rosedark);text-align:right;}

        .doc-profile-card{background:var(--beige);padding:28px;border-radius:4px;border:1px solid var(--border);margin:36px 0;display:flex;gap:24px;align-items:center;}
        .doc-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid white;flex-shrink:0;}
        .doc-name{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--sage2);margin-bottom:4px;}
        .doc-title-role{font-size:12px;letter-spacing:0.08em;color:var(--rosedark);text-transform:uppercase;font-weight:600;margin-bottom:8px;}
        .doc-text{font-size:13px;color:#555;line-height:1.65;}

        .faq-accordion{margin:32px 0;}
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

        .crosslinks-sec{background:var(--beige);padding:70px 80px;border-top:1px solid var(--border);}
        .crosslinks-inner{max-width:1280px;margin:0 auto;}
        .treat-cards-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:28px;}
        .nav-card{background:white;padding:20px;text-decoration:none;color:inherit;border:1px solid var(--border);border-radius:4px;transition:all 0.2s;}
        .nav-card:hover{border-color:var(--rosedark);transform:translateY(-3px);}
        .nav-card-title{font-family:var(--font-dm-serif),serif;font-size:16px;color:var(--sage2);margin-bottom:6px;}
        .nav-card-arrow{font-size:12px;color:var(--rosedark);}

        @media(max-width:960px){
          .hero-banner{padding:40px 24px 30px;}
          .hero-wrap{grid-template-columns:1fr;gap:30px;}
          .hero-media img{height:280px;}
          .layout-grid{padding:45px 24px;grid-template-columns:1fr;gap:40px;}
          .sticky-side{position:static;}
          .zones-container{grid-template-columns:1fr;}
          .dos-donts{grid-template-columns:1fr;}
          .crosslinks-sec{padding:50px 24px;}
          .treat-cards-grid{grid-template-columns:repeat(2,1fr);}
        }
        @media(max-width:600px){
          .hero-banner{padding:30px 16px 20px;}
          .layout-grid{padding:35px 16px;}
          .page-h1{font-size:32px;}
          .treat-cards-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-wrap">
          <div>
            <Link href="/behandlungen" className="back-nav">
              {lang === "de" ? "← Alle Behandlungen" : "← All Treatments"}
            </Link>
            <div className="tagline">Faltenbehandlung & Ästhetik Zürich Seefeld</div>
            <h1 className="page-h1">Botox Behandlung in Zürich Seefeld</h1>
            <p className="page-subtitle">
              Sanfte Faltenglättung, entspannte Mimik und gezielte Faltenprävention bei MedEsthec. 
              Ärztlich durchgeführt durch <strong>Dipl. Arzt Awad Abuawad</strong> an der Seefeldstrasse 187 — mit feindosierter Präzision («Baby-Botox») ohne maskenhaften Effekt.
            </p>
            <div className="hero-badges">
              <span className="badge-pill">✓ Schweizer Fachkompetenz (FMH)</span>
              <span className="badge-pill">✓ Kein Starre-Effekt («Baby-Botox»)</span>
              <span className="badge-pill">✓ Behandlung ab CHF 250.–</span>
              <span className="badge-pill">✓ Keine Ausfallzeit (15–20 Min.)</span>
            </div>
            <div className="hero-cta">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-book">
                Online Termin buchen
              </a>
              <a href="tel:+41442440990" className="btn-call">
                044 244 09 90
              </a>
            </div>
          </div>
          <div className="hero-media">
            <img src="/botox.jpeg" alt="Botox Behandlung Zürich Seefeld — MedEsthec" />
            <div className="media-badge">
              <strong>Dipl. Arzt Awad Abuawad</strong> · Seefeldstrasse 187, 8008 Zürich
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <div style={{ background: "var(--cream)" }}>
        <div className="layout-grid">
          {/* Main Article: Complete In-Depth Pillar Guide */}
          <article className="main-article">
            <h2>Was ist Botulinumtoxin und wie wirkt es gegen Falten?</h2>
            <p className="lead-p">
              Botulinumtoxin Typ A (allgemein bekannt unter dem Markennamen Botox®) gilt in der modernen ästhetischen Medizin als der weltweite Goldstandard zur nicht-chirurgischen Glättung dynamischer Mimikfalten. Mimikfalten entstehen im Laufe des Lebens durch wiederholte, oft unbewusste Muskelkontraktionen beim Lachen, Stirnrunzeln, Blinzeln oder Konzentrieren. Mit abnehmender Elastizität und Kollagendichte der Haut graben sich diese temporären Linien dauerhaft als statische Falten ein.
            </p>
            <p className="prose-p">
              Auf zellulärer Ebene blockiert Botulinumtoxin gezielt und reversibel die Freisetzung des Botenstoffes <strong>Acetylcholin</strong> an der motorischen Endplatte zwischen Nervenende und Muskelzelle. Infolgedessen empfängt der Zielmuskel vorübergehend keine Kontraktionssignale mehr und entspannt sich vollkommen. Die darüber liegende Haut gewinnt ihre Ruhephase zurück: Vorhandene Linien glätten sich harmonisch, und das wiederholte Einquetschen der Haut wird effektiv unterbunden. Bei MedEsthec in Zürich Seefeld setzen wir auf das Konzept des <em>«Micro-Dosing» (Baby-Botox)</em>: minimale, präzise kalkulierte Dosen, die die Mimik entspannen, ohne ihr die natürliche Lebendigkeit und emotionale Ausdruckskraft zu rauben.
            </p>

            <h2>Welche Zonen und Anwendungsbereiche behandeln wir?</h2>
            <p className="prose-p">
              Botulinumtoxin ist ausserordentlich vielseitig einsetzbar. Neben den klassischen Falten des oberen Gesichtsdrittels bieten wir in unserer Zürcher Praxis fundierte Spezialindikationen für das mittlere und untere Gesicht sowie die medizinische Behandlung von Zähneknirschen und vermehrtem Schwitzen:
            </p>

            <div className="zones-container">
              {zones.map((z, idx) => (
                <div className="zone-item" key={idx}>
                  <div className="zone-muscle">{z.muscle}</div>
                  <h3>{z.title}</h3>
                  <p className="zone-desc">{z.desc}</p>
                  <div className="zone-fee">{z.price}</div>
                </div>
              ))}
            </div>

            <h2>Wirkungseintritt, Wirkungsweise & Haltbarkeit</h2>
            <p className="prose-p">
              Viele Patientinnen und Patienten fragen, wie schnell das Ergebnis sichtbar wird und wie lange die Glättung anhält. Da Botulinumtoxin einen biochemischen Prozess an den Nervenendigungen auslöst, tritt die Wirkung nicht unmittelbar in der Behandlungskabine ein, sondern entwickelt sich schrittweise:
            </p>

            <div className="timeline-card">
              <div className="timeline-day">Tag 1–3</div>
              <div className="timeline-content">
                <h4>Erste Muskelentspannung</h4>
                <p>Erste spürbare Entspannung im behandelten Areal. Die Muskelkontraktion fühlt sich bereits gedämpft an, während das optische Hautbild sich allmählich beruhigt.</p>
              </div>
            </div>

            <div className="timeline-card">
              <div className="timeline-day">Tag 10–14</div>
              <div className="timeline-content">
                <h4>Vollständiges Endergebnis</h4>
                <p>Die maximale Wirkung ist vollständig entfaltet. Die Haut ist sichtlich ebenmässig, Fältchen sind geglättet und der Blick wirkt wach und erholt. Nach 14 Tagen bieten wir bei Bedarf eine Feinkontrolle an.</p>
              </div>
            </div>

            <div className="timeline-card">
              <div className="timeline-day">Monat 4–6</div>
              <div className="timeline-content">
                <h4>Wirkungsdauer & Auffrischung</h4>
                <p>Der Körper baut den Wirkstoff über natürliche Stoffwechselwege allmählich wieder ab. Bei den meisten Personen hält der Glättungseffekt 4 bis 6 Monate an. Bei regelmässigen Auffrischungen «verlernt» die Muskulatur das gewohnheitsmässige Faltenwerfen, sodass die Intervalle sich verlängern können.</p>
              </div>
            </div>

            <h2>Verhalten nach der Behandlung: Die ersten Tage (Do's & Don'ts)</h2>
            <p className="prose-p">
              Die Injektion von Botulinumtoxin dauert nur 15 bis 20 Minuten und ist mit feinsten 30G/32G-Spezialnadeln nahezu schmerzlos. Um eine ungewollte Verteilung des Wirkstoffs in benachbarte Muskelgruppen zu vermeiden und ein makelloses Resultat zu sichern, bitten wir Sie, die folgenden medizinischen Verhaltensregeln zu beachten:
            </p>

            <div className="dos-donts">
              <div className="dos-box">
                <div className="box-title">Empfohlen (Do's)</div>
                <ul className="box-list">
                  <li>In den ersten 4 Stunden nach der Behandlung aufrecht bleiben (kein Hinlegen, kein Bücken).</li>
                  <li>Die mimischen Muskeln in der ersten Stunde sanft betätigen (Brauen heben, lächeln), um die Wirkstoffaufnahme zu fördern.</li>
                  <li>Leichte Einstichrötungen mit sauberem Kühlpad (ohne Druck) kühlen.</li>
                  <li>Normales Make-up kann nach ca. 2 bis 3 Stunden vorsichtig aufgetragen werden.</li>
                </ul>
              </div>
              <div className="donts-box">
                <div className="box-title">Zu vermeiden (Don'ts)</div>
                <ul className="box-list">
                  <li>24 Stunden kein intensiver Sport, kein schweisstreibendes Fitnesstraining.</li>
                  <li>48 Stunden keine Sauna, kein Solarium, keine heissen Dampfbäder und keine direkte intensive Sonnenexposition.</li>
                  <li>Keinen Alkohol am Behandlungstag konsumieren (erhöhtes Risiko für Hämatome).</li>
                  <li>10 bis 14 Tage auf aggressive Gesichtspeelings, Massagen oder Microneedling im Injektionsareal verzichten.</li>
                </ul>
              </div>
            </div>

            <h2>Kontraindikationen & Medizinische Sicherheit</h2>
            <p className="prose-p">
              Als ärztlich geleitete Praxis für ästhetische Medizin in Zürich steht Ihre Sicherheit und Gesundheit an erster Stelle. Vor jeder Injektion führt Dipl. Arzt Awad Abuawad eine gewissenhafte Anamnese durch. In folgenden Fällen führen wir keine Behandlung mit Botulinumtoxin durch:
            </p>
            <ul style={{ paddingLeft: "24px", marginBottom: "24px", fontSize: "14px", lineHeight: "1.8", color: "#4a4a4a" }}>
              <li><strong>Schwangerschaft und Stillzeit:</strong> Aus ethischen und präventiven Gründen wird während dieser Zeit keine Injektionstherapie durchgeführt.</li>
              <li><strong>Neuromuskuläre Erkrankungen:</strong> Krankheitsbilder wie Myasthenia gravis, Lambert-Eaton-Syndrom oder ALS stellen absolute Kontraindikationen dar.</li>
              <li><strong>Lokale Infektionen:</strong> Akute Hautentzündungen, Ekzeme, offene Wunden oder aktiver Herpes simplex an den geplanten Einstichstellen.</li>
              <li><strong>Allergien & Unverträglichkeiten:</strong> Bekannte Überempfindlichkeit gegen Botulinumtoxin Typ A oder Hilfsstoffe wie Albumin.</li>
              <li><strong>Akute Einnahme starker Blutverdünner:</strong> Nach Absprache sollte die Einnahme von gerinnungshemmenden Schmerzmitteln (Aspirin, Ibuprofen) 3 Tage vor dem Termin pausiert werden, um blaue Flecken zu minimieren.</li>
            </ul>

            <h2>Transparente Preise für Botox in Zürich</h2>
            <p className="prose-p">
              Wir legen grossen Wert auf transparente, faire Preisgestaltung ohne versteckte Nebenkosten. Alle Tarife verstehen sich inklusive ausführlicher ärztlicher Vorbesprechung, individuellem Behandlungsplan, Premium-Wirkstoff und Nachkontrolle:
            </p>

            <div className="pricing-table-wrap">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Behandlungsbereich</th>
                    <th>Inbegriffene Zonen</th>
                    <th style={{ textAlign: "right" }}>Honorar (CHF)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1 Einzelzone</strong></td>
                    <td>Zornesfalte ODER Krähenfüsse ODER Stirnfalten</td>
                    <td className="price-col">ab CHF 250.–</td>
                  </tr>
                  <tr>
                    <td><strong>2 Zonen (Kombination)</strong></td>
                    <td>z.B. Zornesfalte + Stirnfalten</td>
                    <td className="price-col">CHF 450.–</td>
                  </tr>
                  <tr>
                    <td><strong>3 Zonen (Full Upper Face)</strong></td>
                    <td>Zornesfalte + Stirn + Krähenfüsse beidseits</td>
                    <td className="price-col">CHF 550.–</td>
                  </tr>
                  <tr>
                    <td><strong>Masseter Behandlung</strong></td>
                    <td>Zähneknirschen (Bruxismus) & Gesichtsverschmälerung</td>
                    <td className="price-col">CHF 500.–</td>
                  </tr>
                  <tr>
                    <td><strong>Hyperhidrose-Therapie</strong></td>
                    <td>Übermässiges Schwitzen beider Achseln (6–12 Monate Ruhe)</td>
                    <td className="price-col">CHF 700.–</td>
                  </tr>
                  <tr>
                    <td><strong>Feinkorrekturen / Add-ons</strong></td>
                    <td>Gummy Smile, Bunny Lines oder Pflastersteinkinn</td>
                    <td className="price-col">ab CHF 150.–</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Doctor Profile Box for E-E-A-T */}
            <div className="doc-profile-card">
              <img src="/doc2.webp" alt="Dipl. Arzt Awad Abuawad — Botox Spezialist Zürich" className="doc-avatar" />
              <div>
                <div className="doc-title-role">Ärztliche Leitung & Spezialist für Ästhetik</div>
                <h3 className="doc-name">Dipl. Arzt Awad Abuawad</h3>
                <p className="doc-text">
                  Eidgenössisches Diplom als Arzt, Facharzt für Allgemeinmedizin FMH und zertifizierter Spezialist für minimal-invasive ästhetische Gesichtsbehandlungen. Mit über 15 Jahren klinischer Erfahrung in der Schweiz legt Dipl. Arzt Abuawad höchsten Wert auf feine, typgerechte Proportionen und wissenschaftlich geprüfte Methoden.
                </p>
              </div>
            </div>

            {/* Vorher / Nachher Section */}
            <h2>Vorher-Nachher Ergebnisse & Natürlichkeit</h2>
            <p className="prose-p">
              Die Kunst einer gelungenen Botox-Behandlung liegt darin, dass niemand sieht, <em>dass</em> etwas gemacht wurde — man sieht lediglich, dass Sie erholt, frisch und positiv wirken. Wir vermeiden Überdosierungen («Frozen Face») konsequent. Vor jeder Behandlung fotografieren wir Ihre Mimik in Ruhe sowie bei maximaler Bewegung, um den Vorher-Nachher-Verlauf bei der Nachkontrolle nach 14 Tagen objektiv zu vergleichen.
            </p>

            {/* Visible FAQ Accordion */}
            <h2>Häufig gestellte Fragen zu Botox in Zürich (FAQ)</h2>
            <div className="faq-accordion">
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

            <h2>Praxisstandort im Seefeld & Terminvereinbarung</h2>
            <p className="prose-p">
              Unsere Praxis MedEsthec befindet sich an der <strong>Seefeldstrasse 187, 8008 Zürich</strong> im eleganten Seefeldquartier (Kreis 8), nur wenige Schritte vom Zürichsee entfernt. Dank hervorragender Anbindung an Tramlinien 2 und 4 sowie die S-Bahn-Station Tiefenbrunnen erreichen Sie uns rasch aus dem gesamten Grossraum Zürich, von Küsnacht, Zollikon, Erlenbach sowie aus Zürich City.
            </p>
            <p className="prose-p">
              Vereinbaren Sie Ihren Termin bequem online über unser Terminsystem oder rufen Sie uns während der Praxiszeiten an. Wir freuen uns darauf, Sie persönlich zu beraten.
            </p>
          </article>

          {/* Sticky Sidebar with Quick Facts & Booking */}
          <aside>
            <div className="sticky-side">
              <div className="side-card">
                <div className="side-title">Behandlungsüberblick</div>
                <div className="data-row">
                  <span className="data-key">Dauer</span>
                  <span className="data-val">15–25 Minuten</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Preise</span>
                  <span className="data-val">ab CHF 250.–</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Wirkungseintritt</span>
                  <span className="data-val">nach 2–4 Tagen</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Maximaler Effekt</span>
                  <span className="data-val">nach 10–14 Tagen</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Haltbarkeit</span>
                  <span className="data-val">4–6 Monate</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Ausfallzeit</span>
                  <span className="data-val">Keine (sofort fit)</span>
                </div>
                <div className="data-row">
                  <span className="data-key">Nachkontrolle</span>
                  <span className="data-val">nach 14 Tagen inkl.</span>
                </div>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-side-book">
                  Jetzt Termin buchen
                </a>
                <p className="side-note">Kostenlose ärztliche Erstberatung im Rahmen der Behandlung</p>
              </div>

              <div className="loc-box">
                <h4>Praxis Zürich Seefeld</h4>
                <p><strong>MedEsthec Zürich</strong><br />Seefeldstrasse 187<br />8008 Zürich (Kreis 8)</p>
                <p>📞 <strong>044 244 09 90</strong><br />✉️ info@med-esthec.ch</p>
                <p>🚋 Tram 2, 4 bis <em>Fröhlichstrasse</em> oder <em>Wildbach</em><br />🚆 S-Bahn bis <em>Bahnhof Tiefenbrunnen</em></p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Internal Linking & Related Treatments */}
      <section className="crosslinks-sec">
        <div className="crosslinks-inner">
          <h2 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: "28px", color: "var(--sage2)" }}>
            Weitere beliebte Behandlungen bei MedEsthec
          </h2>
          <div className="treat-cards-grid">
            {ALL_TREATMENTS.filter((t) => t.slug !== "botox").slice(0, 8).map((tr) => (
              <Link href={`/behandlungen/${tr.slug}`} key={tr.slug} className="nav-card">
                <div className="nav-card-title">{tr.name[lang]}</div>
                <div className="nav-card-arrow">Mehr erfahren →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
