import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="julaine"
      tag="Next-Gen Biostimulatoren"
      title="Juläine Biostimulatoren in Zürich Seefeld"
      intro="Regenerative Gewebserneuerung auf höchstem Niveau: Juläine von Nordberg Medical vereint bio-stimulierende Polymilchsäure (PLA) und regenerierende Polynukleotide (PDRN) an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad für natürliche Hautdichte und Elastizität."
      photo="/julaine.webp"
      about={{
        lead: "Die moderne ästhetische Medizin bewegt sich weg von der blossen Auffüllung mit künstlichen Gelen hin zur biologischen Zellaktivierung: Warum die Haut nur künstlich aufpolstern, wenn man die körpereigenen Zellen dazu bringen kann, sich selbst zu regenerieren? **Juläine** von Nordberg Medical repräsentiert die neueste Generation skandinavischer Premium-Biostimulatoren.",
        text: "Die innovative Rezeptur kombiniert bioresorbierbare Mikropartikel aus Polymilchsäure mit hochgereinigten Polynukleotiden. Während die Polymilchsäure die Fibroblasten über Monate hinweg zur massiven Neubildung von Typ-I-Kollagen anregt, fördern die Polynukleotide die Mikrozirkulation, Feuchtigkeitsbindung und Gewebereparatur. In der Praxis MedEsthec in Zürich Seefeld wendet Dipl. Arzt Awad Abuawad Juläine für Patientinnen an, die eine tiefgreifende Hautstraffung und Verfeinerung ohne unnatürliche Gesichtsveränderung anstreben.",
      }}
      zones={{
        title: "Indikationen für Juläine Biostimulatoren",
        items: [
          { title: "Wangen & Mittelgesicht", desc: "Wiederherstellung von Hautfestigkeit und Spannkraft bei erschlaffendem Gewebe ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Unterkieferkante & Hals", desc: "Festigung der Übergangszone von Kinn zu Hals und Milderung von Knitterhaut ab CHF 500.–.", price: "ab CHF 500.–" },
          { title: "Dekolleté Straffung", desc: "Tiefenwirksame Kollagenstimulation bei sonnengeschädigter Knitterhaut ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Kombination mit Sculptra®", desc: "Synergistische Behandlungskonzepte für maximalen Volumen- und Straffungseffekt.", price: "Kombi-Paket" },
        ],
      }}
      steps={{
        title: "Behandlungsablauf mit Juläine bei MedEsthec",
        items: [
          { title: "Gewebeanalyse & Beratung", desc: "Beurteilung der Hautelastizität und Festlegung der Injektionspunkte." },
          { title: "Lokalanästhesie", desc: "Schonende Vorbereitung des Areals für eine absolut schmerzarme Behandlung." },
          { title: "Fächerförmige Injektion", desc: "Gleichmässiges Einbringen der Partikel in das subkutane Gewebe mit feinen Kanülen." },
          { title: "Sanfte Modellage", desc: "Sanfte Verteilung des Produkts im Behandlungsgebiet." },
        ],
      }}
      dos={[
        "Injektionsareale in den ersten Stunden vorsichtig mit einem sauberen Tuch kühlen, um Schwellungen zu minimieren.",
        "Ausreichend stilles Wasser trinken (unterstützt die Feuchtigkeitsbindung von Hyaluron und den Lymphabfluss).",
        "Am Behandlungstag aufrechte Kopfhaltung bewahren und sanft auf dem Rücken schlafen.",
        "Täglich konsequenten medizinischen Sonnenschutz (SPF 50+) auftragen, um Pigmentierungen an Einstichstellen zu verhindern.",
      ]}
      donts={[
        "48 Stunden kein schweisstreibender Sport, keine Sauna, kein Solarium oder Dampfbad.",
        "Die behandelten Areale in den ersten 24 Stunden nicht massieren, drücken oder reiben.",
        "24 Stunden vor und nach der Injektion auf Alkohol und blutverdünnende Schmerzmittel (z.B. Aspirin) verzichten.",
        "Keine invasiven kosmetischen Gesichtsbehandlungen oder Massagen in den ersten 14 Tagen nach der Injektion.",
      ]}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
        { label: "Hersteller", val: "Nordberg Medical (Schweden)" },
        { label: "Dauer", val: "ca. 45 Minuten" },
        { label: "Haltbarkeit", val: "Bis zu 2 Jahre" },
        { label: "Preise", val: "ab CHF 450.–" },
      ]}
      faqs={[
        { q: "Was ist der Unterschied zwischen Juläine und herkömmlichen Fillern?", a: "Klassische Hyaluronsäure-Filler füllen Falten sofort mechanisch auf, bauen sich aber nach 9–12 Monaten wieder ab. Juläine hingegen ist ein Biostimulator: Es regt den Körper an, eigenes Kollagen und Elastin nachzubilden. Das Ergebnis ist vollkommen natürlich und hält bis zu 2 Jahre an." },
        { q: "Wann sind die Ergebnisse von Juläine sichtbar?", a: "Da die körpereigene Kollagenbildung Zeit benötigt, entwickeln sich die Ergebnisse schrittweise über 4 bis 8 Wochen. Die Haut wird fühlbar dichter, elastischer und straffer." },
        { q: "Wie viele Sitzungen werden empfohlen?", a: "Für ein optimales Ergebnis empfehlen wir eine Kur von 2 bis 3 Behandlungen im Abstand von ca. 6 bis 8 Wochen." },
        { q: "Was kostet Juläine bei MedEsthec Zürich?", a: "Die Behandlungspreise beginnen ab CHF 450.– pro Sitzung, abhängig von der Grösse des Behandlungsareals und der verwendeten Produktmenge." },
        { q: "Gibt es Ausfallzeiten?", a: "Es gibt kaum Ausfallzeiten. Leichte Schwellungen oder minimale Blutergüsse an den Einstichstellen klingen nach 1 bis 3 Tagen ab." },
      ]}
    />
  );
}
