"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const EMAILJS_SERVICE  = "service_j9o8jnc";
const EMAILJS_TEMPLATE = "template_fbt5c4c";
const EMAILJS_KEY      = "B_fJZKVRIM0c9S-mA";
const BOOKING_URL      = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";

export default function Home() {
  const [lang, setLang] = useState<Lang>("de");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState("");
  const nameRef     = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef    = useRef<HTMLInputElement>(null);
  const phoneRef    = useRef<HTMLInputElement>(null);
  const treatRef    = useRef<HTMLSelectElement>(null);
  const messageRef  = useRef<HTMLTextAreaElement>(null);

  const handleFormSubmit = async () => {
    setFormError("");
    const name     = nameRef.current?.value.trim() ?? "";
    const lastName = lastNameRef.current?.value.trim() ?? "";
    const email    = emailRef.current?.value.trim() ?? "";
    const phone    = phoneRef.current?.value.trim() ?? "";
    const treat    = treatRef.current?.value ?? "";
    const message  = messageRef.current?.value.trim() ?? "";
    if (!name || !email) {
      setFormError(lang === "de" ? "Bitte Name und E-Mail ausfüllen." : "Please fill in name and email.");
      return;
    }
    setFormSending(true);
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE, template_id: EMAILJS_TEMPLATE, user_id: EMAILJS_KEY,
          template_params: {
            from_name: `${name} ${lastName}`.trim(), from_email: email, phone,
            subject: treat || "Terminanfrage",
            message: message || `Terminanfrage.\nBehandlung: ${treat || "Nicht angegeben"}`,
            email,
          },
        }),
      });
      if (res.ok) { 
        setFormSent(true); 
        if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
          (window as any).gtag("event", "generate_lead");
        }
      } else { throw new Error(); }
    } catch {
      setFormError(lang === "de" ? "Fehler beim Senden. Bitte erneut versuchen." : "Error sending. Please try again.");
    }
    setFormSending(false);
  };

  const homeFaqs = [
    {
      q: "Welche ästhetischen Behandlungen bietet MedEsthec in Zürich Seefeld an?",
      a: "Wir sind spezialisiert auf minimal-invasive Behandlungen ohne chirurgische Operation: Botox-Faltenunterspritzung (Zornesfalte, Stirn, Krähenfüsse), Masseter-Botox bei Zähneknirschen und Gesichtsverschlankung, Hyaluronsäure-Filler (Lippen aufspritzen, Wangenaufbau, Jawline), Endolifting Laser-Hautstraffung, PRP-Eigenbluttherapie (Vampir-Lifting & Alopezie), Lipolyse (Fett-weg-Spritze an Doppelkinn & Körper) sowie Mesotherapie, Biostimulatoren (Sculptra) und medizinische Laser-Haarentfernung.",
    },
    {
      q: "Wer führt die Behandlungen bei MedEsthec durch?",
      a: "Alle Injektionen, Laserbehandlungen und individuellen Beratungsgespräche werden persönlich von Dipl. Arzt Awad Abuawad (Facharzt für Allgemeinmedizin FMH mit Spezialisierung auf ästhetische Medizin) durchgeführt. Sie geniessen höchste Schweizer Qualitäts- und Sicherheitsstandards und fundierte anatomische Fachkompetenz.",
    },
    {
      q: "Sind die Behandlungen mit Ausfallzeiten verbunden?",
      a: "Nein. Unser Fokus liegt auf schonenden, nicht-invasiven «Lunchtime Treatments». Nach Injektionen mit Botox oder Hyaluronsäure sind Sie in der Regel sofort wieder voll gesellschaftsfähig. Bei intensiveren Verfahren wie dem subkutanen Endolifting oder der Fett-weg-Spritze klingt eine leichte Schwellung meist innerhalb von 1 bis 3 Tagen vollständig ab.",
    },
    {
      q: "Besteht bei Botox oder Hyaluron die Gefahr eines maskenhaften oder übertriebenen Aussehens?",
      a: "Nein. Wir lehnen künstlich wirkende Überkorrekturen («Frozen Look» oder übertriebene Schlauchbootlippen) entschieden ab. Unser ärztlicher Leiter Dipl. Arzt Awad Abuawad praktiziert das moderne Konzept des «Baby-Botox» und des feindosierten Volumenaufbaus. Ziel ist es, Ihre natürliche Mimik zu bewahren und Ihr Gesicht erholt, frisch und vital wirken zu lassen.",
    },
    {
      q: "Wie lange halten die Resultate der verschiedenen Behandlungen an?",
      a: "Botox hält typischerweise 4 bis 6 Monate an. Hyaluronsäure-Filler im Lippenbereich halten 6 bis 9 Monate, im Bereich der Wangen und Jawline 12 bis 18 Monate. Die Ergebnisse einer Laser-Hautstraffung mit Endolifting oder einer Kollagenstimulation mit Sculptra bleiben in der Regel 2 bis 3 Jahre stabil.",
    },
    {
      q: "Wo befindet sich die Praxis und gibt es Parkplätze?",
      a: "Unsere Hauptpraxis befindet sich an der Seefeldstrasse 187 in 8008 Zürich (Kreis 8), wenige Schritte von den Tramhaltestellen Fröhlichstrasse und Wildbach (Linien 2 und 4) sowie dem Bahnhof Tiefenbrunnen entfernt. Öffentliche Parkplätze in der blauen und weissen Zone stehen direkt im Quartier zur Verfügung. Ein zweiter Standort befindet sich an der Badenerstrasse 621 in 8048 Zürich Altstetten.",
    },
    {
      q: "Was kosten die beliebtesten Behandlungen bei MedEsthec?",
      a: "Wir legen Wert auf absolute Preistransparenz: Botox beginnt ab CHF 250.– (1 Zone), 2 Zonen kosten CHF 450.–, 3 Zonen CHF 550.–. Lippenunterspritzung mit Hyaluron ab CHF 450.–. Fett-weg-Spritze ab CHF 300.–. PRP Eigenbluttherapie ab CHF 350.–. Endolifting Laserstraffung ab CHF 1'400.–. Alle Preise verstehen sich inklusive ärztlicher Voruntersuchung und Nachkontrolle.",
    },
    {
      q: "Wie vereinbare ich einen Termin bei MedEsthec?",
      a: "Termine können Sie rund um die Uhr direkt online über unser integriertes Buchungssystem (arzt-direkt) auswählen oder während unserer Sprechstundenzeiten telefonisch unter 044 244 09 90 vereinbaren.",
    },
  ];

  const t = {
    de: {
      heroTag: "Ästhetische Medizin · Zürich Seefeld",
      heroTitle1: "Ästhetische Medizin", heroTitle2: "in", heroTitle3: "Zürich Seefeld",
      heroSub: "Ihre Praxis für minimal-invasive Behandlungen: Botox, Hyaluron, PRP, Endolifting & Fett-weg-Spritze an der Seefeldstrasse 187. Natürliche Ergebnisse ohne OP — ärztlich geleitet von Dipl. Arzt Awad Abuawad.",
      heroBtn: "Termin online buchen", heroBtn2: "Alle Behandlungen",
      badge1: "4.9 ★★★★★", badge1sub: "Patientenbewertungen",
      stat1: "15+", stat1l: "Jahre Erfahrung", stat2: "20+", stat2l: "Behandlungen", stat3: "2", stat3l: "Standorte ZH",
      aboutTag: "Über MedEsthec",
      aboutTitle: "Massgeschneiderte\nÄsthetik für Ihre\nnatürliche Ausstrahlung",
      aboutText: "Herzlich willkommen bei MedEsthec Zürich. Unter der ärztlichen Leitung von Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH) bieten wir Ihnen im Herzen des Zürcher Seefelds ein breites Spektrum an modernen, wissenschaftlich fundierten Behandlungen. Wir verzichten bewusst auf radikale chirurgische Eingriffe und setzen stattdessen auf feindosierte Präzision («Baby-Botox», typgerechter Hyaluronaufbau, Endolift-Laserstraffung). Unser Ziel ist kein künstlicher «Maskeneffekt», sondern ein erholtes, frisches und vitales Erscheinungsbild.",
      aboutDoc: "Dipl. Arzt Awad Abuawad", aboutDocRole: "Praxisleitung & Allgemeinmedizin FMH",
      treatTag: "Behandlungsspektrum",
      treatTitle: "Evidenzbasierte Verfahren\nfür Gesicht & Körper",
      treatments: [
        { slug: "botox",          name: "Botox Behandlung Zürich",          desc: "Falten sanft glätten: Zornesfalte, Stirn, Krähenfüsse & Masseter ab CHF 250.–.", img: "/botox.jpeg", featured: true },
        { slug: "hyaluron",       name: "Hyaluronsäure & Filler",          desc: "Natürliche Lippenunterspritzung, Wangenaufbau & Jawline ab CHF 450.–.", img: "/hyaluron.jpg" },
        { slug: "endolifting",    name: "Endolifting Laserstraffung",      desc: "Subkutane Hautstraffung von Doppelkinn & Hals ohne Skalpell ab CHF 1'400.–.", img: "/endolifting.webp" },
        { slug: "prp",            name: "PRP Vampir-Lifting",               desc: "100% biologische Eigenbluttherapie gegen Haarausfall & für Glow ab CHF 350.–.", img: "/prp-before-after.webp" },
        { slug: "lipolyse",       name: "Fett-weg-Spritze",                 desc: "Gezielte Fettreduktion an Doppelkinn, Bauch & Hüften ab CHF 300.–.", img: "/og-image.jpg" },
        { slug: "mesotherapie",   name: "Mesotherapie & Anti-Aging",       desc: "Tiefenhydratation mit Vitaminen & unvernetzter Hyaluronsäure CHF 300.–.", img: "/mesotherapie.jpeg" },
      ],
      apptTag: "Termin vereinbaren",
      apptTitle: "Termin\nvereinbaren",
      apptText: "Wir beraten Sie gerne in einem unverbindlichen Gespräch an der Seefeldstrasse 187. Schreiben Sie uns — wir melden uns innerhalb von 24 Stunden bei Ihnen.",
      apptBtn: "Anfrage senden",
      apptFields: ["Vorname", "Nachname", "E-Mail Adresse", "Telefonnummer", "Behandlung wählen"],
      whyTag: "Warum MedEsthec",
      whyTitle: "Ihr Weg zu\nnatürlicher Frische",
      whyItems: [
        { icon: "leaf",   title: "Natürliche Frische",   desc: "Subtile, typgerechte Resultate ohne Maskeneffekt oder Überkorrektur." },
        { icon: "tech",   title: "Modernste Technik",    desc: "Zertifizierte Schweizer Laser- und Injektionssysteme neuester Generation." },
        { icon: "doctor", title: "Ärztliche Betreuung",  desc: "Durchführung persönlich durch Dipl. Arzt Awad Abuawad (FMH)." },
        { icon: "heart",  title: "Zentrale Standorte",   desc: "Praxis Seefeld (Kreis 8) & Altstetten (Kreis 9) mit bester ÖV-Anbindung." },
      ],
      ctaTitle: "Lassen Sie sich unverbindlich beraten",
      readMore: "Mehr erfahren",
    },
    en: {
      heroTag: "Aesthetic Medicine · Zurich Seefeld",
      heroTitle1: "Aesthetic Medicine", heroTitle2: "in", heroTitle3: "Zurich Seefeld",
      heroSub: "Your clinic for minimally invasive treatments: Botox, Hyaluron, PRP, Endolifting & Lipolysis at Seefeldstrasse 187. Natural results without surgery — led by Dipl. Arzt Awad Abuawad.",
      heroBtn: "Book appointment", heroBtn2: "All Treatments",
      badge1: "4.9 ★★★★★", badge1sub: "Patient reviews",
      stat1: "15+", stat1l: "Years Experience", stat2: "20+", stat2l: "Treatments", stat3: "2", stat3l: "Zurich Clinics",
      aboutTag: "About MedEsthec",
      aboutTitle: "Tailored aesthetics\nfor your natural\nconfidence",
      aboutText: "Welcome to MedEsthec Zurich. Under the medical direction of Dipl. Arzt Awad Abuawad (General Medicine FMH), we offer evidence-based, minimally invasive facial treatments in Zurich Seefeld. We prioritize precision micro-dosing and harmonious volume over radical surgical alterations, keeping your expressions alive, relaxed and fresh.",
      aboutDoc: "Dipl. Arzt Awad Abuawad", aboutDocRole: "Practice Director & General Medicine FMH",
      treatTag: "Our Treatments",
      treatTitle: "Evidence-based solutions\nfor face and body",
      treatments: [
        { slug: "botox",          name: "Botox Treatment Zurich",          desc: "Frown lines, forehead & masseter slimming from CHF 250.–.", img: "/botox.jpeg", featured: true },
        { slug: "hyaluron",       name: "Hyaluronic Acid & Fillers",       desc: "Natural lip enhancement, cheeks & jawline from CHF 450.–.", img: "/hyaluron.jpg" },
        { slug: "endolifting",    name: "Endolifting Laser",               desc: "Subdermal skin tightening without surgery from CHF 1'400.–.", img: "/endolifting.webp" },
        { slug: "prp",            name: "PRP Vampire Facelift",            desc: "Autologous plasma for hair loss & glow from CHF 350.–.", img: "/prp-before-after.webp" },
        { slug: "lipolyse",       name: "Fat-Dissolving Injections",       desc: "Targeted fat reduction for chin & body from CHF 300.–.", img: "/og-image.jpg" },
        { slug: "mesotherapie",   name: "Mesotherapy",                     desc: "Deep skin hydration & vitamin cocktails CHF 300.–.", img: "/mesotherapie.jpeg" },
      ],
      apptTag: "Book Appointment",
      apptTitle: "Schedule a\nConsultation",
      apptText: "We look forward to welcoming you at Seefeldstrasse 187. Send us a message — we respond within 24 hours.",
      apptBtn: "Send request",
      apptFields: ["First name", "Last name", "Email address", "Phone number", "Choose treatment"],
      whyTag: "Why MedEsthec",
      whyTitle: "Your trusted\naesthetic clinic",
      whyItems: [
        { icon: "leaf",   title: "Natural Results",    desc: "Subtle enhancements preserving your unique expressions without frozen look." },
        { icon: "tech",   title: "Latest Technology",  desc: "Certified Swiss medical equipment and top-tier aesthetic devices." },
        { icon: "doctor", title: "Medical Doctor Care", desc: "Consultations and procedures conducted by Dipl. Arzt Awad Abuawad." },
        { icon: "heart",  title: "Central Locations",  desc: "Clinics in Zurich Seefeld (Kreis 8) & Altstetten (Kreis 9)." },
      ],
      ctaTitle: "Book your consultation today",
      readMore: "Learn more",
    },
  }[lang];

  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": "https://www.med-esthec.ch/#clinic",
        "name": "MedEsthec Zürich — Praxis für Ästhetische Medizin",
        "url": "https://www.med-esthec.ch",
        "telephone": "+41442440990",
        "email": "info@med-esthec.ch",
        "medicalSpecialty": "Aesthetic Medicine",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Seefeldstrasse 187",
          "addressLocality": "Zürich",
          "postalCode": "8008",
          "addressCountry": "CH"
        },
        "founder": {
          "@type": "Physician",
          "name": "Dipl. Arzt Awad Abuawad",
          "jobTitle": "Praxisleitung & Allgemeinmedizin FMH"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.med-esthec.ch/#faq",
        "mainEntity": homeFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />

      <NavBar lang={lang} setLang={setLang} />

      <main role="main">
        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <div className="hero-tag">{t.heroTag}</div>
            <h1 className="hero-title">
              {t.heroTitle1}{" "}
              <span className="italic">{t.heroTitle2}</span><br />
              {t.heroTitle3}
            </h1>
            <p className="hero-sub">{t.heroSub}</p>
            <div className="hero-btns">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary"
                onClick={() => {
                  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                    (window as any).gtag("event", "book_appointment");
                  }
                }}
              >{t.heroBtn}</a>
              <Link href="/behandlungen" className="btn-outline">{t.heroBtn2}</Link>
            </div>
            <div className="hero-badge">
              <div className="badge-icon">⭐</div>
              <div>
                <div style={{color:"var(--rosedark)",fontSize:13,fontWeight:500}}>{t.badge1}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>{t.badge1sub}</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-right-slider">
              <BeforeAfterSlider lang={lang} />
            </div>
            <div className="hero-stats">
              <div className="stat"><div className="stat-val">{t.stat1}</div><div className="stat-lbl">{t.stat1l}</div></div>
              <div className="stat"><div className="stat-val">{t.stat2}</div><div className="stat-lbl">{t.stat2l}</div></div>
              <div className="stat"><div className="stat-val">{t.stat3}</div><div className="stat-lbl">{t.stat3l}</div></div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            <span className="marquee-item">
              MEDESTHEC ✦ ÄSTHETISCHE MEDIZIN ✦ BOTOX ZÜRICH ✦ HYALURON SEEFELD ✦ ENDOLIFTING ✦ PRP ✦
            </span>
            <span className="marquee-item">
              MEDESTHEC ✦ ÄSTHETISCHE MEDIZIN ✦ BOTOX ZÜRICH ✦ HYALURON SEEFELD ✦ ENDOLIFTING ✦ PRP ✦
            </span>
          </div>
        </div>

        {/* ABOUT */}
        <section className="about">
          <div className="about-inner">
            <div className="about-img-wrap">
              <Image
                src="/doc2.webp"
                alt={t.aboutDoc} width={600} height={560}
                sizes="(max-width: 960px) 100vw, 50vw"
                style={{width:"100%",height:560,objectFit:"cover",objectPosition:"top",borderRadius:4,display:"block"}}
              />
              <div className="about-badge">
                <div className="big">15+</div>
                <div className="sm">{lang==="de"?"Jahre Erfahrung":"Years experience"}</div>
              </div>
            </div>
            <div>
              <div className="sec-tag">{t.aboutTag}</div>
              <h2 className="sec-title">{t.aboutTitle}</h2>
              <p className="about-text">{t.aboutText}</p>
              <div className="about-doc">
                <div className="about-doc-icon">👨‍⚕️</div>
                <div>
                  <div className="about-doc-name">{t.aboutDoc}</div>
                  <div className="about-doc-role">{t.aboutDocRole}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TREATMENTS OVERVIEW */}
        <section className="treatments">
          <div className="treat-inner">
            <div style={{marginBottom:56}}>
              <div className="sec-tag">{t.treatTag}</div>
              <h2 className="sec-title">{t.treatTitle}</h2>
            </div>
            <div className="treat-grid">
              {t.treatments.map((tr: any) => (
                <Link href={`/behandlungen/${tr.slug}`} key={tr.slug} className={`treat-card ${tr.featured ? "treat-card-featured" : ""}`}>
                  <div className="treat-img-wrap" style={{ position: "relative" }}>
                    {tr.featured && (
                      <div className="treat-badge" style={{ position: "absolute", top: 12, right: 12, background: "var(--rosedark)", color: "white", padding: "4px 12px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 2, zIndex: 10 }}>
                        Top
                      </div>
                    )}
                    <Image src={tr.img} alt={tr.name} width={400} height={220}
                      sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                      style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
                  </div>
                  <div className="treat-body">
                    <div className="treat-name">{tr.name}</div>
                    <p className="treat-desc">{tr.desc}</p>
                    <div className="treat-link">{t.readMore} →</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CLINICAL PHILOSOPHY & WHY NON-SURGICAL */}
        <section style={{ background: "white", padding: "100px 80px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="sec-tag">Ärztliche Leitlinien & Philosophie</div>
            <h2 className="sec-title">Warum minimal-invasive ästhetische Medizin in Zürich die Zukunft ist</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, marginTop: 32 }}>
              <div>
                <p style={{ fontSize: 16, lineHeight: 1.85, color: "#4a4a4a", marginBottom: 20 }}>
                  Früher galt das klassische chirurgische Facelift oft als der einzige Weg zur optischen Verjüngung. Doch operative Eingriffe bergen erhebliche medizinische Risiken: Vollnarkose, unumkehrbare Schnitte, sichtbare Narbenbildung, wochenlange Ausfallzeiten und vor allem die gefürchtete Gefahr eines starren, unnatürlich veränderten Gesichtsausdrucks.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4a4a", marginBottom: 20 }}>
                  Bei <strong>MedEsthec Zürich</strong> haben wir uns aus tiefer ärztlicher Überzeugung auf moderne, evidenzbasierte <strong>minimal-invasive Ästhetik</strong> spezialisiert. Unter der persönlichen Leitung von <strong>Dipl. Arzt Awad Abuawad</strong> (Allgemeinmedizin FMH mit Schwerpunkt auf ästhetischen Injektionen und Lasermedizin) behandeln wir gezielt die biologischen Ursachen der Hautalterung — anstatt nur oberflächliche Symptome zu kaschieren.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4a4a" }}>
                  Unser oberstes medizinisches Credo lautet: <em>«Authentische Ästhetik verfeinert, verändert aber nicht.»</em> Sie verlassen unsere Zürcher Praxis nicht mit einem fremden Aussehen, sondern wirken erholt, vital und frisch — so, als hätten Sie gerade einen dreiwöchigen Erholungsurlaub am Zürichsee genossen.
                </p>
              </div>
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4a4a", marginBottom: 20 }}>
                  Mit hochreinen Muskelentspannern (Botulinumtoxin Typ A), biokompatiblen Hyaluronsäure-Fillern, körpereigenen Thrombozyten-Wachstumsfaktoren (PRP-Vampir-Lifting) sowie hochmodernen apparativen Technologien wie dem subdermalen <strong>Endolifting-Laser</strong> und dem <strong>SecretPro RF-Microneedling</strong> erreichen wir Straffungseffekte, die vor wenigen Jahren nur chirurgisch denkbar waren.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4a4a", marginBottom: 20 }}>
                  Die Vorteile für unsere Patientinnen und Patienten sind immens: Nahezu schmerzfreie Durchführung unter topischer Betäubung, millimetergenaue Dosierung auf Zehntel-Milliliter, sofortige oder rasche Gesellschaftsfähigkeit («Lunchtime Treatments») und vollkommene Sicherheit durch die exklusive Verwendung von bei Swissmedic zugelassenen Premium-Präparaten.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4a4a" }}>
                  Zudem ist jede Behandlung vollkommen skalierbar und reversibel: Wir bauen Resultate schrittweise und harmonisch auf, sodass sich Ihr Umfeld lediglich über Ihre strahlende Ausstrahlung wundert.
                </p>
              </div>
            </div>

            {/* THE 3 PILLARS OF FACIAL REJUVENATION */}
            <div style={{ marginTop: 60, paddingTop: 50, borderTop: "1px solid var(--border)" }}>
              <div className="sec-tag">Der MedEsthec Behandlungsdreiklang</div>
              <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 26, color: "var(--sage2)", marginBottom: 24 }}>
                Die 3 Säulen ganzheitlicher, natürlicher Gesichtsverjüngung
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
                <div style={{ background: "var(--cream)", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--rosedark)", fontWeight: 600, marginBottom: 8 }}>Säule 1 · Mimikentspannung</div>
                  <h4 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 20, color: "var(--sage2)", marginBottom: 12 }}>Botox & Neurotoxine</h4>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 14 }}>
                    Gezielte Entspannung überaktiver mimischer Gesichtsmuskeln. Glättet Zornesfalten (Glabella), Stirnfalten und Krähenfüsse, ohne das Gesicht einzufrieren. Ermöglicht zudem Facial Slimming am Masseter und effektive Hyperhidrose-Therapie.
                  </p>
                  <Link href="/behandlungen/botox" style={{ fontSize: 12, color: "var(--rosedark)", fontWeight: 600, textTransform: "uppercase" }}>Botox entdecken →</Link>
                </div>

                <div style={{ background: "var(--cream)", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--rosedark)", fontWeight: 600, marginBottom: 8 }}>Säule 2 · Volumen & Kontur</div>
                  <h4 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 20, color: "var(--sage2)", marginBottom: 12 }}>Hyaluron & Biostimulatoren</h4>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 14 }}>
                    Rekonstruktion jugendlicher Stützstrukturen: Sinnliche Lippen, pralle Wangenknochen, definierte Jawline und sanftes Auffüllen von Augenringen. Biostimulatoren wie Sculptra® regen zusätzlich über Monate körpereigenes Kollagen an.
                  </p>
                  <Link href="/behandlungen/hyaluron" style={{ fontSize: 12, color: "var(--rosedark)", fontWeight: 600, textTransform: "uppercase" }}>Hyaluron entdecken →</Link>
                </div>

                <div style={{ background: "var(--cream)", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--rosedark)", fontWeight: 600, marginBottom: 8 }}>Säule 3 · Gewebestraffung</div>
                  <h4 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 20, color: "var(--sage2)", marginBottom: 12 }}>Laser, RF & Skinbooster</h4>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 14 }}>
                    Tiefenwirksame Gewebestraffung und Hauterneuerung: Subdermales Endolifting schmilzt Doppelkinnfett ein und strafft die Halspartie; Cutera SecretPro verfeinert Poren und Narben; Biorevitalisierung spendet intensiven Teint-Glow.
                  </p>
                  <Link href="/behandlungen/endolifting" style={{ fontSize: 12, color: "var(--rosedark)", fontWeight: 600, textTransform: "uppercase" }}>Endolifting entdecken →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-STEP TREATMENT JOURNEY */}
        <section style={{ background: "var(--beige)", padding: "100px 80px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="sec-tag">Der Ablauf</div>
            <h2 className="sec-title">In 4 Schritten zu Ihrem Wunschergebnis</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 40 }}>
              <div style={{ background: "white", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 32, color: "var(--rosedark)", marginBottom: 12 }}>01</div>
                <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>Ärztliche Analyse</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                  Gründliche Untersuchung Ihrer Mimik, Gesichtsproportionen und Hautstruktur in diskreter Atmosphäre an der Seefeldstrasse.
                </p>
              </div>
              <div style={{ background: "white", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 32, color: "var(--rosedark)", marginBottom: 12 }}>02</div>
                <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>Massgeschneiderter Plan</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                  Gemeinsame Festlegung der optimalen Methoden, Zonen und Dosierungen mit transparenter Kostenaufklärung ohne Überraschungen.
                </p>
              </div>
              <div style={{ background: "white", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 32, color: "var(--rosedark)", marginBottom: 12 }}>03</div>
                <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>Schonende Behandlung</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                  Präzise Durchführung mit ultrafeinen Spezialkanülen und lokaler Betäubung. Kaum spürbar und ohne lange Ausfallzeiten.
                </p>
              </div>
              <div style={{ background: "white", padding: 28, borderRadius: 4, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 32, color: "var(--rosedark)", marginBottom: 12 }}>04</div>
                <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 18, color: "var(--sage2)", marginBottom: 10 }}>14-Tage-Kontrolle</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
                  Kostenloser Kontrolltermin nach zwei Wochen zur gemeinsamen Begutachtung des Ergebnisses und feinen Perfektionierung.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLINICAL ADVANTAGES & TWO LOCATIONS EXPANSION */}
        <section style={{ background: "white", padding: "100px 80px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="sec-tag">Standorte & Sprechstunden</div>
            <h2 className="sec-title">Zwei erstklassige Standorte in Zürich</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 60, marginTop: 32 }}>
              <div>
                <p style={{ fontSize: 16, lineHeight: 1.85, color: "#4a4a4a", marginBottom: 20 }}>
                  Um unseren Patientinnen und Patienten aus der gesamten Region Zürich den bestmöglichen Zugang zu bieten, praktiziert Dipl. Arzt Awad Abuawad an zwei hochmodernen Standorten: im eleganten <strong>Zürich Seefeld (Kreis 8)</strong> und im dynamischen <strong>Zürich Altstetten (Kreis 9)</strong>.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 28 }}>
                  <div style={{ background: "var(--cream)", padding: 24, borderRadius: 4, border: "1px solid var(--border)" }}>
                    <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 20, color: "var(--sage2)", marginBottom: 8 }}>Seefeldstrasse 187</h3>
                    <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 12 }}>
                      <strong>Zürich Seefeld (Kreis 8)</strong> — Ruhige Praxisatmosphäre in Seenähe. Erreichbar mit Tram 2 & 4 (Haltestelle Fröhlichstrasse oder Wildbach) sowie S-Bahn Tiefenbrunnen.
                    </p>
                    <Link href="/kontakt" style={{ fontSize: 12, color: "var(--rosedark)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Anfahrt Details →</Link>
                  </div>
                  <div style={{ background: "var(--cream)", padding: 24, borderRadius: 4, border: "1px solid var(--border)" }}>
                    <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 20, color: "var(--sage2)", marginBottom: 8 }}>Badenerstrasse 621</h3>
                    <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 12 }}>
                      <strong>Zürich Altstetten (Kreis 9)</strong> — Ideal angebunden für Patientinnen und Patienten aus Zürich West und dem Limmattal. Tram 2 (Farbhof) und Bus 31 wenige Schritte entfernt.
                    </p>
                    <Link href="/kontakt" style={{ fontSize: 12, color: "var(--rosedark)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Anfahrt Details →</Link>
                  </div>
                </div>
              </div>

              <div style={{ background: "var(--beige)", padding: 36, borderRadius: 4, border: "1px solid var(--border)", boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
                <h3 style={{ fontFamily: "var(--font-dm-serif, serif)", fontSize: 22, color: "var(--sage2)", marginBottom: 16 }}>
                  Sprechstunden & Kontakt
                </h3>
                <div style={{ borderBottom: "1px dashed var(--border)", padding: "10px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>Mittwoch & Freitag</span>
                  <span style={{ fontWeight: 500 }}>14:00 – 18:00 Uhr</span>
                </div>
                <div style={{ borderBottom: "1px dashed var(--border)", padding: "10px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>Samstag</span>
                  <span style={{ fontWeight: 500 }}>10:00 – 13:00 & 14:00 – 18:00 Uhr</span>
                </div>
                <div style={{ borderBottom: "1px dashed var(--border)", padding: "10px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>Telefon</span>
                  <span style={{ fontWeight: 500 }}>044 244 09 90</span>
                </div>
                <div style={{ borderBottom: "1px dashed var(--border)", padding: "10px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>E-Mail</span>
                  <span style={{ fontWeight: 500 }}>info@med-esthec.ch</span>
                </div>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "block", textAlign: "center", marginTop: 24, padding: "14px 20px" }}>
                  Termin online reservieren
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* HOMEPAGE FAQ SECTION */}
        <section style={{ background: "var(--cream)", padding: "100px 80px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="sec-tag">Häufige Fragen</div>
            <h2 className="sec-title">Wissenswertes zu unseren Behandlungen in Zürich</h2>
            <div style={{ marginTop: 36, maxWidth: 900 }}>
              {homeFaqs.map((f, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} style={{ background: "white", border: "1px solid var(--border)", borderRadius: 4, marginBottom: 12, overflow: "hidden" }}>
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{ width: "100%", padding: "20px 24px", background: "none", border: "none", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-dm-serif, serif)", fontSize: 18, color: "var(--sage2)" }}
                    >
                      <span>{f.q}</span>
                      <span style={{ color: "var(--rosedark)", fontSize: 22, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: "0 24px 22px", fontSize: 14, color: "#555", lineHeight: 1.8 }}>
                        <p>{f.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* APPOINTMENT */}
        <section className="appt">
          <div className="appt-content">
            <div className="appt-left">
              <span className="appt-italic-tag">
                {lang==="de" ? "Ihre Schönheit" : "your beauty"}
              </span>
              <h2 className="appt-left-title">
                {lang==="de"
                  ? "Unser Team hilft\nIhnen, sich jeden\nTag wohl zu fühlen"
                  : "Our team helps\nyou feel your best\nevery day"}
              </h2>
              <p className="appt-left-text">{t.apptText}</p>
              <div className="appt-contact-row">
                <div className="appt-contact-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.37 2 2 0 0 1 3.62 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <a href="tel:0442440990" className="appt-contact-link">044 244 09 90</a>
                </div>
                <div className="appt-contact-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <a href="mailto:info@med-esthec.ch" className="appt-contact-link">info@med-esthec.ch</a>
                </div>
              </div>
            </div>

            <div className="appt-mid">
              <svg className="appt-mid-flower" viewBox="0 0 300 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M150 480 C148 420 140 340 130 260" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M130 260 C90 200 40 190 20 150 C60 140 110 170 130 260Z" fill="none" stroke="#bbb" strokeWidth="1.2"/>
                <path d="M130 260 C170 195 220 182 242 142 C202 132 152 162 130 260Z" fill="none" stroke="#bbb" strokeWidth="1.2"/>
                <path d="M134 320 C100 270 58 265 36 230 C68 220 110 248 134 320Z" fill="none" stroke="#bbb" strokeWidth="1"/>
                <path d="M134 320 C168 268 210 262 234 228 C202 218 160 246 134 320Z" fill="none" stroke="#bbb" strokeWidth="1"/>
                <ellipse cx="128" cy="145" rx="22" ry="38" stroke="#ccc" strokeWidth="1" transform="rotate(-20 128 145)"/>
                <ellipse cx="128" cy="145" rx="22" ry="38" stroke="#ccc" strokeWidth="1" transform="rotate(20 128 145)"/>
                <ellipse cx="128" cy="145" rx="38" ry="22" stroke="#ccc" strokeWidth="1" transform="rotate(-20 128 145)"/>
                <circle cx="128" cy="145" r="10" stroke="#ccc" strokeWidth="1"/>
              </svg>
              <Image src="/img-1.webp" alt="Ästhetische Medizin Zürich" width={500} height={680}
                sizes="(max-width: 960px) 100vw, 33vw"
                className="appt-mid-img"
                style={{objectFit:"contain",objectPosition:"bottom center",width:"100%",height:"100%",display:"block"}} />
            </div>

            <div className="appt-form">
              <div className="appt-form-title">{t.apptTag}</div>
              <div className="form-row">
                <input aria-label={t.apptFields[0]} ref={nameRef} className="field field-last" style={{marginBottom:0}} placeholder={t.apptFields[0]} />
                <input aria-label={t.apptFields[1]} ref={lastNameRef} className="field field-last" style={{marginBottom:0}} placeholder={t.apptFields[1]} />
              </div>
              <div style={{height:12}} />
              <input aria-label={t.apptFields[2]} ref={emailRef} className="field" placeholder={t.apptFields[2]} type="email" />
              <input aria-label={t.apptFields[3]} ref={phoneRef} className="field" placeholder={t.apptFields[3]} type="tel" />
              <select aria-label={t.apptFields[4]} ref={treatRef} className="field" style={{appearance:"none",backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",backgroundRepeat:"no-repeat",backgroundPosition:"right 14px center"}}>
                <option value="">{t.apptFields[4]}</option>
                {t.treatments.map(tr=><option key={tr.slug}>{tr.name}</option>)}
              </select>
              <textarea aria-label={lang==="de"?"Ihre Nachricht":"Your message"} ref={messageRef} className="field" style={{height:90,resize:"vertical"}} placeholder={lang==="de"?"Ihre Nachricht (optional)":"Your message (optional)"} />
              {formError && <p style={{color:"var(--rosedark)",fontSize:13,marginBottom:10}}>{formError}</p>}
              {formSent && <p style={{color:"var(--sage)",fontSize:13,marginBottom:10}}>✓ {lang==="de"?"Nachricht gesendet! Wir melden uns bald.":"Message sent! We'll be in touch soon."}</p>}
              <button onClick={handleFormSubmit} disabled={formSending} className="btn-primary"
                style={{width:"100%",textAlign:"center",border:"none",cursor:formSending?"wait":"pointer",opacity:formSending?0.7:1}}>
                {formSending?(lang==="de"?"Wird gesendet...":"Sending..."):formSent?"✓ Gesendet":t.apptBtn}
              </button>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="why">
          <div className="why-inner">
            <div className="why-header">
              <div className="sec-tag">{t.whyTag}</div>
              <h2 className="sec-title">{t.whyTitle}</h2>
            </div>
            <div className="why-grid">
              {t.whyItems.map((w,i)=>(
                <div className="why-card" key={w.title}>
                  <div className="why-icon-wrap">
                    {w.icon==="leaf"   &&<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>}
                    {w.icon==="tech"   &&<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/></svg>}
                    {w.icon==="doctor"&&<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M16 11h6"/></svg>}
                    {w.icon==="heart" &&<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--rosedark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>}
                  </div>
                  <div className="why-title">{w.title}</div>
                  <p className="why-desc">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="sec-tag">{lang==="de"?"Kontakt & Standorte":"Contact"}</div>
          <h2 className="sec-title">{t.ctaTitle}</h2>
          <div className="cta-phone"><a href="tel:0442440990">044 244 09 90</a></div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary"
            onClick={() => {
              if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                (window as any).gtag("event", "book_appointment");
              }
            }}
          >
            {lang==="de"?"Termin online buchen":"Book appointment"}
          </a>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
}
