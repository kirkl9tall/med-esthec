import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie viel kostet die Fett-weg-Spritze in Zürich bei MedEsthec?",
    a: "Die Behandlungskosten beginnen ab CHF 300.– pro Sitzung für kleine Zonen wie das Doppelkinn oder Hängebäckchen. Für grössere Areale wie Bauch oder Hüften bieten wir transparente Paketpreise ab CHF 500.– an. Eine 3er-Kur ist vergünstigt erhältlich.",
  },
  {
    q: "Wie funktioniert die Fett-weg-Spritze biochemisch?",
    a: "Der Wirkstoffkomplex basiert auf hochreinem Phosphatidylcholin (PPC) und Desoxycholsäure (DOC). PPC ist ein natürlicher Bestandteil aus Sojalecithin, der die Membranen der Fettzellen aufweicht, während Desoxycholsäure das Fett emulgiert. Die zerstörten Fettzellen werden vom Körper auf natürlichem Weg über die Leber verstoffwechselt.",
  },
  {
    q: "Wie viele Behandlungen sind nötig und wann sieht man Resultate?",
    a: "In der Regel werden 2 bis 4 Behandlungen im Abstand von 4 bis 6 Wochen empfohlen. Erste sichtbare Reduktionen zeigen sich etwa 3 bis 4 Wochen nach der ersten Sitzung, wenn der enzymatische Abbauprozess abgeschlossen ist.",
  },
  {
    q: "Ist das Ergebnis der Fett-weg-Spritze dauerhaft?",
    a: "Ja. Einmal aufgelöste Fettzellen können sich im Erwachsenenalter nicht neu bilden. Solange Sie Ihr Körpergewicht im Wesentlichen stabil halten, bleibt das Ergebnis der Konturierung dauerhaft erhalten.",
  },
  {
    q: "Welche Körperstellen können behandelt werden?",
    a: "Besonders erfolgreich behandeln wir das Doppelkinn, verschwommene Jawlines (Hängebäckchen), den Unterbauch, die Flanken («Love Handles»), die Reiterhosen an den Oberschenkeln, BH-Röllchen am Rücken sowie die Oberarme («Winkearme»).",
  },
];

export default function FettWegSpritzeZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Fett-weg-Spritze Zürich" />}
        tag="Injektionslipolyse · Zürich Seefeld"
        title="Fett-weg-Spritze in Zürich — Gezielte Fettreduktion ohne OP"
        photo={{ src: "/og-image.jpg", alt: "Fett-weg-Spritze Zürich Seefeld" }}
        actions={<><BookingButton>Termin online buchen</BookingButton><PhoneButton>Tel. 044 244 09 90</PhoneButton></>}
      >
        <p>
          Hartnäckige Fettpolster an Doppelkinn, Bauch oder Hüften dauerhaft abbauen — ohne Skalpell, ohne Narben und ohne Narkose. Ärztlich durchgeführt von Dipl. Arzt Awad Abuawad bei MedEsthec an der Seefeldstrasse 187.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Fett-weg-Spritze"
              book="Termin online buchen"
              facts={[
                { label: "Standort", val: "Seefeldstrasse 187\n8008 Zürich" },
                { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Wirkstoff", val: "Phosphatidylcholin (PPC)" },
                { label: "Dauer", val: "ca. 20–30 Minuten" },
                { label: "Sitzungen", val: "2–4 empfohlen" },
                { label: "Preis ab", val: "CHF 300.–" },
              ]}
            />
          </>
        }
      >
        <h2>Gezielte Fettpolster-Auflösung mit Injektionslipolyse</h2>
        <p>
          Viele Menschen kennen das Problem: Trotz gesunder Ernährung und regelmässigem Fitnesstraining halten sich kleine, hartnäckige Fettpolster an bestimmten Körperarealen hartnäckig. Ein ausgeprägtes Doppelkinn, sogenannte «Love Handles» an den Flanken oder störende Pölsterchen am Unterbauch lassen sich durch Sport oft kaum beeinflussen.
        </p>
        <p>
          Die <strong>Fett-weg-Spritze (medizinisch: Injektionslipolyse)</strong> bietet hier eine hocheffektive, nicht-operative Lösung. Unter ärztlicher Aufsicht von <strong>Dipl. Arzt Awad Abuawad</strong> injizieren wir einen bewährten Wirkstoffkomplex mit mikrofeinen Nadeln direkt in das subkutane Fettgewebe. Die Fettzellen werden schonend zerstört und innerhalb weniger Wochen vom Körper dauerhaft ausgeschieden.
        </p>

        <h2>Beliebte Behandlungsareale bei MedEsthec</h2>
        <CardGrid items={[
          { title: "Doppelkinn & Submentalbereich", desc: "Schärfung des Kinn-Hals-Winkels und Beseitigung des störenden Doppelkinns ab CHF 300.– pro Sitzung." },
          { title: "Hängebäckchen (Jowls)", desc: "Wiederherstellung einer klaren Kinn-Kiefer-Linie durch Entlastung der unteren Wangenpartie ab CHF 300.–." },
          { title: "Bauch & Unterbauchfett", desc: "Glättung lokaler Fettdepots, die sich trotz Diät halten. Spürbare Umfangreduktion ab CHF 450.–." },
          { title: "Flanken, Hüften & Reiterhosen", desc: "Harmonische Silhouette und Taillenformung an den seitlichen Problemzonen ab CHF 450.–." },
        ]} />

        <h2>Der Ablauf Ihrer Behandlung in Zürich Seefeld</h2>
        <Steps items={[
          { title: "Diagnostik & Anzeichnen des Areals", desc: "Messung der Fettschichtdicke und präzise Markierung des Zielgebiets im Stehen." },
          { title: "Sanfte Desinfektion & Kühlung", desc: "Vorbereitung der Haut mit desinfizierender Lösung und lokaler Kälteanästhesie zur Schmerzlinderung." },
          { title: "Rasterförmige Mikro-Injektion", desc: "Gleichmässige Injektion des lipolytischen Wirkstoffs im Abstand von ca. 1 bis 1,5 cm." },
          { title: "Nachsorge & biologischer Abbau", desc: "Aufklärung über Trinkmenge (mind. 2–3 Liter Wasser täglich zur Unterstützung der Lymphdrainage)." },
        ]} />

        <h2>Häufig gestellte Fragen (FAQ) zur Fett-weg-Spritze</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
