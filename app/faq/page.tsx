"use client";
import { useState } from "react";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const faqs = {
  de: [
    {
      q: "Benötige ich einen Termin um Auskunft zu Behandlungen zu bekommen?",
      a: "Termine können Sie ganz bequem online vereinbaren. Die Praxis ist telefonisch unter 044 244 09 90 erreichbar — Mittwochs und Freitags 14–18 Uhr und Samstags 10–13 & 14–18 Uhr.",
    },
    {
      q: "Wie viel kostet Botox in Zürich bei MedEsthec?",
      a: "Botox Behandlungen beginnen ab CHF 250.– für 1 Zone (Zornesfalte), CHF 450.– für 2 Zonen und CHF 550.– für 3 Zonen (Zornesfalte + Stirn + Krähenfüsse). Masseter Botox CHF 500.–, Hyperhidrose Achseln CHF 700.–.",
    },
    {
      q: "Was ist Endolifting und was kostet es in der Schweiz?",
      a: "Endolifting (auch Endolift) ist ein minimal-invasives Laserverfahren zur Hautstraffung und Fettreduktion — ohne OP, ohne Narkose, ohne Narben. Bei MedEsthec Zürich: ab CHF 1'400.– für kleine Areale (z.B. Doppelkinn), Full Face CHF 2'200.–.",
    },
    {
      q: "Was kostet die Fett-weg-Spritze (Lipolyse) in Zürich?",
      a: "Die Fett-weg-Spritze (Injektionslipolyse) kostet bei MedEsthec ab CHF 300.– pro Sitzung. In der Regel werden 2–4 Sitzungen für optimale Ergebnisse empfohlen. Behandelbare Zonen: Doppelkinn, Bauch, Oberschenkel, Oberarme.",
    },
    {
      q: "Was ist PRP und wofür wird es eingesetzt?",
      a: "PRP (Platelet-Rich Plasma) ist eine biologische Behandlung mit Ihrem eigenen Blutplasma. Es wird zur Hautverjüngung und gegen Haarausfall eingesetzt. PRP stimuliert die natürliche Kollagenproduktion und regt das Haarwachstum an. Preis: ab CHF 350.– pro Sitzung.",
    },
    {
      q: "Was kostet Mesotherapie in Zürich?",
      a: "Mesotherapie kostet bei MedEsthec Zürich CHF 300.– pro Sitzung. Eine 3er-Kur ist für CHF 800.– erhältlich. Für optimale Ergebnisse werden 3–4 Sitzungen empfohlen.",
    },
    {
      q: "Kann Botox gegen übermässiges Schwitzen (Hyperhidrose) helfen?",
      a: "Ja! Botulinumtoxin ist eine sehr wirksame Behandlung gegen Hyperhidrose (übermässiges Schwitzen) der Achseln. Die Wirkung hält 6–12 Monate an. Kosten bei MedEsthec: CHF 700.–.",
    },
    {
      q: "Wo befindet sich die MedEsthec Praxis in Zürich?",
      a: "MedEsthec befindet sich an der Seefeldstrasse 187, 8008 Zürich (Zürich Seefeld). Öffnungszeiten: Mi & Fr 14–18 Uhr, Sa 10–13 & 14–18 Uhr. Telefon: 044 244 09 90. Termin online buchbar.",
    },
    {
      q: "Ist die Praxis barrierefrei zu erreichen?",
      a: "Der Eingang der Praxis ist barrierefrei zu erreichen. Im Gebäude selbst befindet sich ein Aufzug, der freien Zugang bietet.",
    },
    {
      q: "Was muss ich vor einer Behandlung beachten?",
      a: "Je nach Behandlung wird im Vorhinein mit dem behandelnden Arzt besprochen, welche Vorkehrungen zu treffen sind. Weitere Auskunft erhalten Sie im individuellen Beratungsgespräch.",
    },
    {
      q: "Sind die Behandlungen schmerzhaft?",
      a: "Die meisten unserer Behandlungen sind minimal invasiv und werden mit feinen Nadeln durchgeführt. Auf Wunsch kann eine Betäubungscreme aufgetragen werden, um den Komfort zu maximieren.",
    },
    {
      q: "Wie lange dauern die Behandlungen bei MedEsthec?",
      a: "Die Dauer variiert: Botox ca. 15–30 Minuten, Hyaluron 30–60 Minuten, PRP 45–60 Minuten, Endolifting 60–120 Minuten. Die meisten Behandlungen sind auch in der Mittagspause möglich — keine Ausfallzeit.",
    },
    {
      q: "Wie lange halten die Ergebnisse an?",
      a: "Botox hält ca. 4–6 Monate, Hyaluronsäure-Filler 6–18 Monate, PRP-Ergebnisse können dauerhaft sein, Endolifting 12–18 Monate. Im Beratungsgespräch erläutern wir die spezifischen Ergebnisse.",
    },
    {
      q: "Was sind Biostimulatoren und was bietet MedEsthec an?",
      a: "Biostimulatoren regen die natürliche Kollagen- und Elastinproduktion an. Bei MedEsthec: Sculptra® (Poly-L-Milchsäure), Juläine (Polynukleotide + Polymilchsäure) und weitere. Ab CHF 450.– pro Vial.",
    },
    {
      q: "Wer sind die Ärzte bei MedEsthec Zürich?",
      a: "MedEsthec wird von Dipl. Arzt Awad Abuawad (Praxisleitung, Allgemeinmedizin FMH) geführt. Unser Team steht für höchste Behandlungsqualität und moderne, evidenzbasierte ästhetische Medizin.",
    },
  ],
  en: [
    {
      q: "Do I need an appointment to get information about treatments?",
      a: "Appointments can be made conveniently online. The practice is reachable by phone at 044 244 09 90 — Wednesdays and Fridays 2–6 PM and Saturdays 10–1 & 2–6 PM.",
    },
    {
      q: "How much does Botox cost in Zurich at MedEsthec?",
      a: "Botox treatments at MedEsthec Zurich start from CHF 250.– for 1 zone (frown lines), CHF 450.– for 2 zones, and CHF 550.– for 3 zones. Masseter Botox CHF 500.–, hyperhidrosis underarms CHF 700.–.",
    },
    {
      q: "What is Endolifting and how much does it cost in Switzerland?",
      a: "Endolifting (Endolift) is a minimally invasive laser procedure for skin tightening and fat reduction — no surgery, no anaesthesia, no scars. At MedEsthec Zurich: from CHF 1'400.– for small areas, Full Face CHF 2'200.–.",
    },
    {
      q: "How much does fat-dissolving injection (Lipolysis) cost in Zurich?",
      a: "Lipolysis injections at MedEsthec Zurich start from CHF 300.– per session. Typically 2–4 sessions are recommended. Treatable areas: double chin, abdomen, thighs, upper arms.",
    },
    {
      q: "What is PRP therapy?",
      a: "PRP (Platelet-Rich Plasma) is a biological treatment using your own blood plasma. Used for skin rejuvenation and hair loss treatment. Stimulates natural collagen production and hair growth. From CHF 350.– per session.",
    },
    {
      q: "How much does Mesotherapy cost in Zurich?",
      a: "Mesotherapy at MedEsthec Zurich costs CHF 300.– per session. A 3-session course is available for CHF 800.–. Typically 3–4 sessions are recommended for optimal results.",
    },
    {
      q: "Can Botox help against excessive sweating (hyperhidrosis)?",
      a: "Yes! Botulinum toxin is a very effective treatment for hyperhidrosis (excessive sweating) of the underarms. The effect lasts 6–12 months. Cost at MedEsthec: CHF 700.–.",
    },
    {
      q: "Where is the MedEsthec practice in Zurich?",
      a: "MedEsthec is located at Seefeldstrasse 187, 8008 Zurich (Zurich Seefeld). Opening hours: Wed & Fri 2–6 PM, Sat 10–1 & 2–6 PM. Phone: 044 244 09 90.",
    },
    {
      q: "Is the practice barrier-free?",
      a: "The entrance to the practice is barrier-free. The building also has a lift providing free access.",
    },
    {
      q: "Are the treatments painful?",
      a: "Most of our treatments are minimally invasive and performed with fine needles. A numbing cream can be applied on request to maximise comfort.",
    },
    {
      q: "How long do the results last?",
      a: "Botox lasts approx. 4–6 months, hyaluronic acid 6–18 months, PRP results can be permanent, Endolifting 12–18 months. We explain specifics during consultation.",
    },
    {
      q: "Who are the doctors at MedEsthec Zurich?",
      a: "MedEsthec is led by Dipl. Arzt Awad Abuawad (Practice Director, General Medicine FMH). Our team stands for the highest treatment quality and modern, evidence-based aesthetic medicine.",
    },
  ],
};

function AccordionItem({ q, a, id }: { q: string; a: string; id: number }) {
  const [open, setOpen] = useState(false);
  const ansId = `faq-ans-${id}`;
  const btnId = `faq-btn-${id}`;
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <h3 style={{ margin: 0, padding: 0, fontSize: "inherit", fontWeight: "inherit" }}>
        <button
          id={btnId}
          aria-expanded={open}
          aria-controls={ansId}
          onClick={() => setOpen(!open)}
          style={{
            width: "100%", textAlign: "left", padding: "20px 0",
            background: "none", border: "none", cursor: "pointer",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "var(--sage2)", fontWeight: 400
          }}
        >
          <span>{q}</span>
          <span style={{ fontSize: 22, color: "var(--rosedark)", fontWeight: 300, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
        </button>
      </h3>
      {open && (
        <div id={ansId} role="region" aria-labelledby={btnId} style={{ padding: "0 0 20px", fontSize: 14, lineHeight: 1.8, color: "var(--muted)" }}>{a}</div>
      )}
    </div>
  );
}

const faqCategories = {
  de: [
    {
      title: "Behandlungen & Methoden: Botox, Hyaluron, Endolifting & PRP",
      indices: [2, 4, 6, 9, 10, 12, 13]
    },
    {
      title: "Preise, Kosten & Behandlungsdauer",
      indices: [1, 3, 5, 11]
    },
    {
      title: "Standorte Zürich Seefeld & Altstetten, Termine & Sicherheit",
      indices: [0, 7, 8, 14]
    }
  ],
  en: [
    {
      title: "Treatments & Methods: Botox, Hyaluron, Endolifting & PRP",
      indices: [2, 4, 6, 9, 10, 12, 13]
    },
    {
      title: "Pricing, Costs & Duration",
      indices: [1, 3, 5, 11]
    },
    {
      title: "Locations, Appointments & Safety in Zurich",
      indices: [0, 7, 8, 14]
    }
  ]
};

export default function FAQPage() {
  const [lang, setLang] = useState<Lang>("de");

  const t = {
    de: { tag: "FAQ", title: "Häufig gestellte\nFragen", sub: "Haben Sie weitere Fragen? Rufen Sie uns an!", book: "Termin buchen" },
    en: { tag: "FAQ", title: "Frequently asked\nquestions", sub: "Have more questions? Give us a call!", book: "Book appointment" },
  }[lang];

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --beige: #f5f0e8; --rose: #e8c4b8; --rosedark: #b87060;
          --sage: #4a5e4a; --sage2: #3a4e3a; --cream: #faf8f4;
          --text: #444; --muted: #888; --border: #ddd6cc;
        }
        body { font-family: var(--font-dm-sans), sans-serif; color: var(--text); background: var(--cream); font-weight: 300; }
        .faq-hero { background: var(--beige); padding: 80px 80px 60px; }
        .faq-hero-inner { max-width: 1280px; margin: 0 auto; }
        .faq-tag { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--rosedark); margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .faq-tag-line { width: 28px; height: 1px; background: var(--rosedark); display: inline-block; flex-shrink: 0; }
        .faq-body { padding: 80px 80px 100px; }
        .faq-inner { max-width: 800px; margin: 0 auto; }
        .faq-cta { margin-top: 60px; background: var(--sage); border-radius: 4px; padding: 48px; text-align: center; }
        @media (max-width: 960px) {
          .faq-hero { padding: 60px 28px 40px; }
          .faq-body { padding: 48px 28px 80px; }
          .faq-cta { padding: 36px 24px; }
        }
        @media (max-width: 600px) {
          .faq-hero { padding: 48px 20px 36px; }
          .faq-body { padding: 36px 16px 60px; }
          .faq-cta { padding: 28px 20px; }
        }
      `}</style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs["de"].map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a }
          }))
        })}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": "https://www.med-esthec.ch/faq/#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://www.med-esthec.ch" },
            { "@type": "ListItem", "position": 2, "name": "FAQ", "item": "https://www.med-esthec.ch/faq" }
          ]
        })}}
      />

      <NavBar lang={lang} setLang={setLang} />

      <main role="main">
      <div className="faq-hero">
        <div className="faq-hero-inner">
          <div className="faq-tag">
            <span className="faq-tag-line" />
            {t.tag}
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px,5vw,72px)", color: "var(--sage2)", fontWeight: 400, lineHeight: 1.1, whiteSpace: "pre-line" }}>
            {t.title}
          </h1>
        </div>
      </div>

      <div className="faq-body">
        <div className="faq-inner">
          {faqCategories[lang].map((cat, catIdx) => (
            <div key={catIdx} style={{ marginBottom: 48 }}>
              <h2 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 24,
                color: "var(--sage2)",
                marginBottom: 20,
                paddingBottom: 10,
                borderBottom: "2px solid var(--rosedark)",
                fontWeight: 400
              }}>
                {cat.title}
              </h2>
              {cat.indices.map(idx => {
                const item = faqs[lang][idx];
                return <AccordionItem key={idx} id={idx} q={item.q} a={item.a} />;
              })}
            </div>
          ))}

          <div className="faq-cta">
            <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "white", marginBottom: 12 }}>{t.sub}</p>
            <a href="tel:0442440990" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "var(--rose)", display: "block", textDecoration: "none", marginBottom: 24 }}>
              044 244 09 90
            </a>
            <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", padding: "13px 32px", background: "var(--rosedark)", color: "white", textDecoration: "none", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase" as const, borderRadius: 2, fontWeight: 500 }}>
              {t.book}
            </a>
          </div>
        </div>
      </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
