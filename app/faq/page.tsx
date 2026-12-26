"use client";
import { useState } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/page";
import { BookingButton, Faq, Leaf, PhoneLink, Wrap } from "@/components/ui";
import type { Lang } from "@/lib/site";
import s from "@/components/page/page.module.css";

const faqs = {
  de: [
    {
      q: "Benötige ich einen Termin um Auskunft zu Behandlungen zu bekommen?",
      a: "Termine können Sie ganz bequem online vereinbaren. Die Praxis ist telefonisch unter 044 244 09 90 erreichbar — Mittwochs und Freitags 14–18 Uhr und Samstags 10–13 & 14–18 Uhr.",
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
      a: "Die Dauer variiert: Hyaluron 30–60 Minuten, PRP 45–60 Minuten, Endolifting 60–120 Minuten. Die meisten Behandlungen sind auch in der Mittagspause möglich — keine Ausfallzeit.",
    },
    {
      q: "Wie lange halten die Ergebnisse an?",
      a: "Hyaluronsäure-Filler halten 6–18 Monate, PRP-Ergebnisse können dauerhaft sein, Endolifting 12–18 Monate. Im Beratungsgespräch erläutern wir die spezifischen Ergebnisse.",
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
      a: "Hyaluronic acid lasts 6–18 months, PRP results can be permanent, Endolifting 12–18 months. We explain specifics during consultation.",
    },
    {
      q: "Who are the doctors at MedEsthec Zurich?",
      a: "MedEsthec is led by Dipl. Arzt Awad Abuawad (Practice Director, General Medicine FMH). Our team stands for the highest treatment quality and modern, evidence-based aesthetic medicine.",
    },
  ],
};

const faqCategories = {
  de: [
    {
      title: "Behandlungen & Methoden: Hyaluron, Endolifting & PRP",
      indices: [1, 3, 7, 8, 10, 11]
    },
    {
      title: "Preise, Kosten & Behandlungsdauer",
      indices: [2, 4, 9]
    },
    {
      title: "Standorte Zürich Seefeld & Altstetten, Termine & Sicherheit",
      indices: [0, 5, 6, 12]
    }
  ],
  en: [
    {
      title: "Treatments & Methods: Hyaluron, Endolifting & PRP",
      indices: [1, 3, 7, 8]
    },
    {
      title: "Pricing, Costs & Duration",
      indices: [2, 4]
    },
    {
      title: "Locations, Appointments & Safety in Zurich",
      indices: [0, 5, 6, 9]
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
      <main>
        <PageHero tag={t.tag} title={t.title} />
        <Wrap className={`${s.section} ${s.narrow}`}>
          {faqCategories[lang].map((cat) => (
            <section key={cat.title} className={s.block}>
              <h2>{cat.title}</h2>
              <Faq headings items={cat.indices.map((i) => faqs[lang][i])} />
            </section>
          ))}

          <div className={s.callout}>
            <Leaf className={s.calloutLeaf} />
            <p className={s.title}>{t.sub}</p>
            <div><PhoneLink className={s.phone} /></div>
            <BookingButton>{t.book}</BookingButton>
          </div>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
