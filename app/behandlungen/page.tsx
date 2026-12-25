"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";
import { onImageError } from "@/components/imageFallback";

const treatments = [
  { slug:"beratung", img:"/beratung.webp",
    de:{ name:"Beratungsgespräch", cat:"Beratung", price:"CHF 100.–", note:"Wird bei Behandlung innerhalb 30 Tagen angerechnet", desc:"Ausführliches Erstgespräch und individueller Behandlungsplan. Wir nehmen uns Zeit für Ihre Wünsche.", tags:["Beratung"] },
    en:{ name:"Consultation", cat:"Consultation", price:"CHF 100.–", note:"Credited toward treatment booked within 30 days", desc:"Detailed initial consultation and individual treatment plan. We take time to understand your wishes.", tags:["Beratung"] } },
  { slug:"hyaluron", img:"/hyaluron.jpg",
    de:{ name:"Hyaluronsäure / Filler", cat:"Gesicht", price:"ab CHF 450.–", note:"Lippen CHF 450.–, Wangen ab CHF 750.–, Jawline ab CHF 800.–", desc:"Natürliche Volumenkorrektur für Lippen, Nasolabialfalten, Wangenaufbau, Jawline-Konturierung und Tränenfurche.", tags:["Gesicht"] },
    en:{ name:"Hyaluronic Acid / Filler", cat:"Face", price:"from CHF 450.–", note:"Lips CHF 450.–, cheeks from CHF 750.–, jawline from CHF 800.–", desc:"Natural volume correction for lips, nasolabial folds, cheek augmentation, jawline contouring and tear troughs.", tags:["Gesicht"] } },
  { slug:"botox", img:"/botox.jpeg",
    de:{ name:"Botulinumtoxin / Botox®", cat:"Gesicht", price:"ab CHF 250.–", note:"1 Zone CHF 250.–, 2 Zonen CHF 450.–, 3 Zonen CHF 550.–", desc:"Sanfte Glättung mimischer Falten: Zornesfalte, Stirn, Krähenfüsse. Auch Masseter, Hyperhidrose, Traptox.", tags:["Gesicht"] },
    en:{ name:"Botulinum Toxin / Botox®", cat:"Face", price:"from CHF 250.–", note:"1 zone CHF 250.–, 2 zones CHF 450.–, 3 zones CHF 550.–", desc:"Gentle smoothing of expression lines: frown, forehead, crow's feet. Also masseter, hyperhidrosis, traptox.", tags:["Gesicht"] } },
  { slug:"endolifting", img:"/endolifting.webp",
    de:{ name:"Endolifting", cat:"Gesicht & Körper", price:"ab CHF 1'400.–", note:"Kleine Areale ab CHF 1'400.–, Full Face CHF 2'200.–", desc:"Minimal-invasives Laser-Verfahren zur Hautstraffung und Fettreduzierung ohne Narbenbildung. Doppelkinn, Hals, Gesicht.", tags:["Gesicht","Körper"] },
    en:{ name:"Endolifting", cat:"Face & Body", price:"from CHF 1'400.–", note:"Small areas from CHF 1'400.–, full face CHF 2'200.–", desc:"Minimally invasive laser treatment for skin tightening and fat reduction without scarring. Double chin, neck, face.", tags:["Gesicht","Körper"] } },
  { slug:"secretpro", img:"/secretpro.webp",
    de:{ name:"SecretPro — RF-Microneedling & CO₂", cat:"Gesicht", price:"ab CHF 450.–", note:"Refine CHF 450.–, Ultra CHF 800.–, Revive CHF 1'100.–", desc:"Kombination aus fraktioniertem CO₂-Laser und RF-Microneedling für Anti-Aging und Hautbildverbesserung. Cutera-zertifiziert.", tags:["Gesicht"] },
    en:{ name:"SecretPro — RF-Microneedling & CO₂", cat:"Face", price:"from CHF 450.–", note:"Refine CHF 450.–, Ultra CHF 800.–, Revive CHF 1'100.–", desc:"Combination of fractional CO₂ laser and RF microneedling for anti-aging and skin improvement. Cutera-certified.", tags:["Gesicht"] } },
  { slug:"sculptra", img:"/sculptra.webp",
    de:{ name:"Sculptra® / Biostimulatoren", cat:"Gesicht & Körper", price:"ab CHF 690.–", note:"1 Vial CHF 690.–, 2 Vials CHF 1'200.–", desc:"Poly-L-Milchsäure zur natürlichen Kollagenstimulation. Auch Polynukleotide und weitere Biostimulatoren.", tags:["Gesicht","Körper"] },
    en:{ name:"Sculptra® / Biostimulators", cat:"Face & Body", price:"from CHF 690.–", note:"1 vial CHF 690.–, 2 vials CHF 1'200.–", desc:"Poly-L-lactic acid for natural collagen stimulation. Also polynucleotides and other biostimulators.", tags:["Gesicht","Körper"] } },
  { slug:"biorevitalisierung", img:"/biorevitalisierung.webp",
    de:{ name:"Biorevitalisierung / Skinbooster", cat:"Gesicht", price:"ab CHF 300.–", note:"3er-Kur auf Anfrage", desc:"Tiefe Hauthydratation mit unvernetzter Hyaluronsäure, Vitaminen und Antioxidantien für strahlenden Teint.", tags:["Gesicht"] },
    en:{ name:"Biorevitalisation / Skinbooster", cat:"Face", price:"from CHF 300.–", note:"3-session course on request", desc:"Deep skin hydration with non-crosslinked hyaluronic acid, vitamins and antioxidants for radiant complexion.", tags:["Gesicht"] } },
  { slug:"mesotherapie", img:"/mesotherapie.jpeg",
    de:{ name:"Mesotherapie", cat:"Gesicht", price:"CHF 300.–", note:"3er-Kur CHF 800.–", desc:"Injektion von Vitaminen, Antioxidantien und Hyaluronsäure direkt in die Hautschichten. Anti-Aging und Haarwachstum.", tags:["Gesicht"] },
    en:{ name:"Mesotherapy", cat:"Face", price:"CHF 300.–", note:"3-session course CHF 800.–", desc:"Injection of vitamins, antioxidants and hyaluronic acid into skin layers. Anti-aging and hair growth.", tags:["Gesicht"] } },
  { slug:"ivdrip", img:"/ivdrip.webp",
    de:{ name:"DR. FIDEM DRIPs", cat:"Wellness", price:"ab CHF 250.–", note:"Einzelinfusion CHF 250.–, NAD+ CHF 450.–, 5er-Kur CHF 1'100.–", desc:"Hochdosierte Vitamin- und Nährstoffinfusionen zur Revitalisierung: Immune Boost, Glow, Detox, NAD+.", tags:["Wellness"] },
    en:{ name:"DR. FIDEM DRIPs", cat:"Wellness", price:"from CHF 250.–", note:"Single infusion CHF 250.–, NAD+ CHF 450.–, 5-pack CHF 1'100.–", desc:"High-dose vitamin and nutrient infusions for revitalisation: Immune Boost, Glow, Detox, NAD+.", tags:["Wellness"] } },
  { slug:"haarentfernung", img:"/laser_haarentfernung.jpg",
    de:{ name:"Dauerhafte Laser-Haarentfernung", cat:"Körper", price:"ab CHF 80.–", note:"Oberlippe CHF 80.–, Achseln CHF 120.–, Ganze Beine CHF 400.–", desc:"Medizinischer Diodenlaser EpilMe (Neauvia). Dauerhaft, sanft und schnell für alle Körperstellen.", tags:["Körper"] },
    en:{ name:"Permanent Laser Hair Removal", cat:"Body", price:"from CHF 80.–", note:"Upper lip CHF 80.–, underarms CHF 120.–, full legs CHF 400.–", desc:"Medical diode laser EpilMe (Neauvia). Permanent, gentle and fast for all body areas.", tags:["Körper"] } },
  { slug:"radiofrequenz", img:"/radiofrequenz.jpg",
    de:{ name:"Radiofrequenz SECTUM", cat:"Gesicht & Körper", price:"ab CHF 350.–", note:"3er-Kur CHF 900.–", desc:"Nicht-invasive Hautstraffung mit bipolarer Radiofrequenz (Sectum – Neauvia) für Gesicht und Körper.", tags:["Gesicht","Körper"] },
    en:{ name:"Radiofrequency SECTUM", cat:"Face & Body", price:"from CHF 350.–", note:"3-session course CHF 900.–", desc:"Non-invasive skin tightening with bipolar radiofrequency (Sectum – Neauvia) for face and body.", tags:["Gesicht","Körper"] } },
  { slug:"zo-skinhealth", img:"/zo_skinhealth.webp",
    de:{ name:"ZO® Skin Health", cat:"Skincare", price:"Kostenlose Beratung", note:"Individuelle Therapiepläne auf Anfrage", desc:"Medizinisches Pflegekonzept von Dr. Zein Obagi™. Hochwertige Dermakosmetik und individuelle Hautpflegepläne.", tags:["Skincare"] },
    en:{ name:"ZO® Skin Health", cat:"Skincare", price:"Free consultation", note:"Individual treatment plans on request", desc:"Medical skincare concept by Dr. Zein Obagi™. High-quality dermocosmetics and individual skincare plans.", tags:["Skincare"] } },
  { slug:"hylase", img:"/hylase.jpg",
    de:{ name:"Hylase — Filler-Korrektur", cat:"Gesicht", price:"ab CHF 200.–", note:"Oft kostenlos bei Eigenbehandlung", desc:"Sichere Auflösung unerwünschter oder asymmetrischer Hyaluronsäure-Filler. Schnelle Korrektur möglich.", tags:["Gesicht"] },
    en:{ name:"Hylase — Filler Correction", cat:"Face", price:"from CHF 200.–", note:"Often free for own treatment", desc:"Safe dissolution of unwanted or asymmetric hyaluronic acid fillers. Quick correction possible.", tags:["Gesicht"] } },
  { slug:"julaine", img:"/julaine.webp",
    de:{ name:"Juläine Biostimulatoren", cat:"Gesicht & Körper", price:"ab CHF 450.–", note:"Kombination mit Sculptra® möglich", desc:"Premium-Biostimulator von Nordberg Medical auf Basis von Polynukleotiden und Polymilchsäure. Natürliche Kollagen- und Elastinstimulation.", tags:["Gesicht","Körper"] },
    en:{ name:"Juläine Biostimulators", cat:"Face & Body", price:"from CHF 450.–", note:"Combination with Sculptra® possible", desc:"Premium biostimulator by Nordberg Medical based on polynucleotides and polylactic acid. Natural collagen and elastin stimulation.", tags:["Gesicht","Körper"] } },
  { slug:"vaginalverjuengung", img:"/radiofrequenz.jpg",
    de:{ name:"Vaginale Verjüngung", cat:"Intimästhetik", price:"CHF 800.– / Sitzung", note:"3er-Paket CHF 2'100.–", desc:"Nicht-chirurgische Intimästhetik mit bipolarer Radiofrequenz (Sectum) und Diodenlaser. NEAUVIA Nrose Protokoll — zertifizierte Ärztin.", tags:["Intimästhetik"] },
    en:{ name:"Vaginal Rejuvenation", cat:"Intimate Aesthetics", price:"CHF 800.– / session", note:"3-session package CHF 2'100.–", desc:"Non-surgical intimate aesthetics with bipolar radiofrequency (Sectum) and diode laser. NEAUVIA Nrose Protocol — certified physician.", tags:["Intimästhetik"] } },
];

const catDe=["Alle","Gesicht","Körper","Wellness","Skincare","Intimästhetik","Beratung"];
const catEn=["All","Face","Body","Wellness","Skincare","Intimate Aesthetics","Consultation"];
const catKey=["all","Gesicht","Körper","Wellness","Skincare","Intimästhetik","Beratung"];

export default function BehandlungenPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [filter, setFilter] = useState("all");
  const cats = lang==="de" ? catDe : catEn;
  const filtered = filter==="all" ? treatments : treatments.filter(t=>{
    const tags = lang==="de" ? t.de.tags : t.en.tags;
    const map:Record<string,string[]>={Gesicht:["Gesicht","Face"],Körper:["Körper","Body"],Wellness:["Wellness"],Skincare:["Skincare"],Intimästhetik:["Intimästhetik","Intimate Aesthetics"],Beratung:["Beratung","Consultation"]};
    return (map[filter]??[]).some(k=>tags.includes(k));
  });

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        :root{--beige:#f5f0e8;--beige2:#ede7db;--rose:#e8c4b8;--rosedark:#b87060;--sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--dark:#2a2a2a;--text:#444;--muted:#888;--border:#ddd6cc;}
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;}
        .b-hero{background:var(--beige);padding:56px 80px 44px;border-bottom:1px solid var(--border);}
        .b-hero-in{max-width:1280px;margin:0 auto;}
        .tag{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);margin-bottom:12px;display:flex;align-items:center;gap:10px;}
        .tag::before{content:'';width:28px;height:1px;background:var(--rosedark);}
        .fbar{background:var(--cream);padding:26px 80px;border-bottom:1px solid var(--border);}
        .fin{max-width:1280px;margin:0 auto;display:flex;gap:8px;flex-wrap:wrap;}
        .fb{padding:8px 20px;font-size:12px;letter-spacing:0.1em;border:1px solid var(--border);border-radius:2px;cursor:pointer;font-family:inherit;transition:all 0.2s;background:white;color:var(--text);}
        .fb.active{background:var(--sage);color:white;border-color:var(--sage);}
        .fb:hover:not(.active){border-color:var(--rosedark);color:var(--rosedark);}
        .grid-w{padding:60px 80px 100px;background:white;}
        .grid-i{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
        .card{background:var(--cream);border-radius:4px;overflow:hidden;border:1px solid var(--border);transition:transform 0.3s,box-shadow 0.3s,border-color 0.3s;}
        .card:hover{transform:translateY(-5px);box-shadow:0 16px 40px rgba(184,112,96,0.14);border-color:var(--rosedark);}
        .card img{width:100%;height:220px;object-fit:cover;display:block;}
        .card-b{padding:22px 24px 26px;}
        .card-cat{font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:var(--rosedark);margin-bottom:5px;}
        .card-name{font-family:var(--font-dm-serif),serif;font-size:18px;color:var(--sage2);margin-bottom:5px;line-height:1.25;}
        .card-price{font-size:14px;font-weight:500;color:var(--sage);margin-bottom:3px;}
        .card-note{font-size:11px;color:var(--muted);margin-bottom:10px;}
        .card-desc{font-size:13px;color:var(--muted);line-height:1.75;margin-bottom:14px;}
        .card-cta{font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:var(--rosedark);font-weight:500;text-decoration:none;}
        @media(max-width:960px){.b-hero,.grid-w{padding-left:28px;padding-right:28px;}.b-hero{padding-top:44px;padding-bottom:34px;}.fbar{padding:18px 28px;}.grid-i{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.b-hero{padding:36px 16px 28px;}.fbar{padding:14px 16px;}.fb{padding:6px 12px;font-size:11px;}.grid-w{padding:32px 16px 60px;}.grid-i{grid-template-columns:1fr;}.card img{height:180px;}}
      `}</style>
      <NavBar lang={lang} setLang={setLang} />
      <div className="b-hero"><div className="b-hero-in">
        <div className="tag">{lang==="de"?"Unsere Behandlungen":"Our Treatments"}</div>
        <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(30px,3.8vw,48px)",color:"var(--sage2)",fontWeight:400,lineHeight:1.2,whiteSpace:"pre-line"}}>
          {lang==="de"?"Die passende Behandlung\nfür jedes Anliegen":"The right treatment\nfor every concern"}
        </h1>
      </div></div>
      <div className="fbar"><div className="fin">
        <h2 style={{width:"100%",fontFamily:"'DM Serif Display',serif",fontSize:22,color:"var(--sage2)",marginBottom:12,fontWeight:400}}>
          {lang==="de"?"Behandlungskategorien im Überblick":"Treatment Categories Overview"}
        </h2>
        {cats.map((c,i)=><button key={c} onClick={()=>setFilter(catKey[i])} className={`fb${filter===catKey[i]?" active":""}`}>{c}</button>)}
      </div></div>
      <div className="grid-w">
        <div style={{maxWidth:1280,margin:"0 auto 40px"}}>
          <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:28,color:"var(--sage2)",marginBottom:14,fontWeight:400}}>
            {lang==="de"?"Alle Behandlungen bei MedEsthec Zürich Seefeld":"All Treatments at MedEsthec Zurich Seefeld"}
          </h2>
          <p style={{fontSize:15,color:"#555",lineHeight:1.75,maxWidth:850}}>
            {lang==="de"
              ? "Entdecken Sie unser ganzheitliches Angebot an minimal-invasiven Behandlungen: von der Faltenbehandlung mit Botox und Hyaluron über innovative Laser-Hautstraffung (Endolifting) und PRP-Eigenbluttherapie bis hin zu gezielter Fettreduktion (Lipolyse) und medizinischer Dermakosmetik. Alle Behandlungen werden persönlich von Dipl. Arzt Awad Abuawad durchgeführt."
              : "Explore our comprehensive range of minimally invasive treatments: from wrinkle smoothing with Botox and Hyaluron to advanced laser skin tightening (Endolifting), PRP autologous therapy, and targeted fat reduction (Lipolysis). All procedures conducted by Dipl. Arzt Awad Abuawad."}
          </p>
        </div>
        <div className="grid-i">
        {filtered.map(tr=>{
          const d=lang==="de"?tr.de:tr.en;
          return(
            <Link href={`/behandlungen/${tr.slug}`} key={tr.slug} className="card">
              <img src={tr.img} alt={d.name} onError={onImageError} />
              <div className="card-b">
                <div className="card-cat">{d.cat}</div>
                <h3 className="card-name" style={{fontSize:18,fontWeight:400}}>{d.name}</h3>
                <div className="card-price">{d.price}</div>
                <div className="card-note">{d.note}</div>
                <p className="card-desc">{d.desc}</p>
                <span className="card-cta">
                  {lang==="de"?"Mehr erfahren →":"Learn more →"}
                </span>
              </div>
            </Link>
          );
        })}
      </div></div>
      <Footer lang={lang} />
    </>
  );
}
