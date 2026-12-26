"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/page";
import { Price, RoundPhoto, Wrap } from "@/components/ui";
import { roundPhoto, type PhotoSrc } from "@/lib/photos";
import type { Lang } from "@/lib/site";
import s from "@/components/page/page.module.css";

interface ItemText { name: string; cat: string; price: string; note: string; desc: string; tags: string[] }
interface Item { slug: string; img: PhotoSrc; de: ItemText; en: ItemText }

const treatments: Item[] = [
  { slug:"beratung", img:"/beratung.webp",
    de:{ name:"Beratungsgespräch", cat:"Beratung", price:"CHF 100.–", note:"Wird bei Behandlung innerhalb 30 Tagen angerechnet", desc:"Ausführliches Erstgespräch und individueller Behandlungsplan. Wir nehmen uns Zeit für Ihre Wünsche.", tags:["Beratung"] },
    en:{ name:"Consultation", cat:"Consultation", price:"CHF 100.–", note:"Credited toward treatment booked within 30 days", desc:"Detailed initial consultation and individual treatment plan. We take time to understand your wishes.", tags:["Beratung"] } },
  { slug:"hyaluron", img:"/hyaluron.jpg",
    de:{ name:"Hyaluronsäure / Filler", cat:"Gesicht", price:"ab CHF 450.–", note:"Lippen CHF 450.–, Wangen ab CHF 750.–, Jawline ab CHF 800.–", desc:"Natürliche Volumenkorrektur für Lippen, Nasolabialfalten, Wangenaufbau, Jawline-Konturierung und Tränenfurche.", tags:["Gesicht"] },
    en:{ name:"Hyaluronic Acid / Filler", cat:"Face", price:"from CHF 450.–", note:"Lips CHF 450.–, cheeks from CHF 750.–, jawline from CHF 800.–", desc:"Natural volume correction for lips, nasolabial folds, cheek augmentation, jawline contouring and tear troughs.", tags:["Gesicht"] } },
  { slug:"falten", img:"/beratung.webp",
    de:{ name:"Faltenbehandlung", cat:"Gesicht", price:"Nach Beratung", note:"Individueller Behandlungsplan", desc:"Sanfte Faltenglättung ohne OP. Die passende Methode legen wir im ärztlichen Beratungsgespräch gemeinsam fest.", tags:["Gesicht"] },
    en:{ name:"Wrinkle Treatment", cat:"Face", price:"After consultation", note:"Individual treatment plan", desc:"Gentle wrinkle treatment without surgery. We choose the right method together during your medical consultation.", tags:["Gesicht"] } },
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

/* `key` is one of the tags above */
const CATEGORIES = [
  { key: "all", de: "Alle", en: "All" },
  { key: "Gesicht", de: "Gesicht", en: "Face" },
  { key: "Körper", de: "Körper", en: "Body" },
  { key: "Wellness", de: "Wellness", en: "Wellness" },
  { key: "Skincare", de: "Skincare", en: "Skincare" },
  { key: "Intimästhetik", de: "Intimästhetik", en: "Intimate Aesthetics" },
  { key: "Beratung", de: "Beratung", en: "Consultation" },
];

const TEXT = {
  de: {
    tag: "Unsere Behandlungen",
    title: "Die passende Behandlung\nfür jedes Anliegen",
    categories: "Behandlungskategorien im Überblick",
    all: "Alle Behandlungen bei MedEsthec Zürich Seefeld",
    intro: "Entdecken Sie unser ganzheitliches Angebot an minimal-invasiven Behandlungen: von der Faltenbehandlung mit Hyaluron über innovative Laser-Hautstraffung (Endolifting) und PRP-Eigenbluttherapie bis hin zu gezielter Fettreduktion (Lipolyse) und medizinischer Dermakosmetik. Alle Behandlungen werden persönlich von Dipl. Arzt Awad Abuawad durchgeführt.",
    more: "Mehr erfahren →",
  },
  en: {
    tag: "Our Treatments",
    title: "The right treatment\nfor every concern",
    categories: "Treatment Categories Overview",
    all: "All Treatments at MedEsthec Zurich Seefeld",
    intro: "Explore our comprehensive range of minimally invasive treatments: from wrinkle treatment with Hyaluron to advanced laser skin tightening (Endolifting), PRP autologous therapy, and targeted fat reduction (Lipolysis). All procedures conducted by Dipl. Arzt Awad Abuawad.",
    more: "Learn more →",
  },
};

export default function BehandlungenPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [filter, setFilter] = useState("all");
  const t = TEXT[lang];
  const shown = treatments.filter((item) => filter === "all" || item[lang].tags.includes(filter));

  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main>
        <PageHero tag={t.tag} title={t.title} />
        <Wrap className={s.section}>
          <h2 className={s.sectionTitle}>{t.categories}</h2>
          <div className={s.filters}>
            {CATEGORIES.map((cat) => (
              <button key={cat.key} type="button" aria-pressed={filter === cat.key} onClick={() => setFilter(cat.key)}>
                {cat[lang]}
              </button>
            ))}
          </div>

          <h2 className={s.sectionTitle}>{t.all}</h2>
          <p className={s.intro}>{t.intro}</p>
          <div className={s.treatments}>
            {shown.map((item) => {
              const text = item[lang];
              return (
                <Link href={`/behandlungen/${item.slug}`} key={item.slug}>
                  {/* sizes: wider than the circle, because the sides of the photo are cropped */}
                  <RoundPhoto {...roundPhoto(item.img)} alt={text.name} sizes="(max-width: 640px) 170px, 420px" />
                  <div>
                    <p className={s.category}>{text.cat}</p>
                    <h3>{text.name}</h3>
                    <Price>{text.price}</Price>
                    <p className={s.note}>{text.note}</p>
                    <p>{text.desc}</p>
                    <span className={s.moreLink}>{t.more}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
