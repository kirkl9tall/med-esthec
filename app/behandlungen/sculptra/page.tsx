import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="sculptra"
      tag="Nachhaltiger Kollagenaufbau"
      title="Sculptra® (Poly-L-Milchsäure) in Zürich Seefeld"
      intro="Natürliche Verjüngung von innen: Sculptra® stimuliert die körpereigene Kollagensynthese für schrittweisen Volumenaufbau und langanhaltende Straffung bis zu 2 Jahre. Dipl. Arzt Awad Abuawad bei MedEsthec an der Seefeldstrasse 187."
      photo="/sculptra.webp"
      about={{
        lead: "Mit zunehmendem Alter baut der Körper jährlich etwa 1 % seines Kollagens ab. Das Resultat sind eingefallene Schläfen, schlaffe Wangen, tiefe Falten und ein genereller Elastizitätsverlust der Haut. Herkömmliche Hyaluronsäure-Filler können einzelne Falten füllen, regen jedoch die grossflächige biologische Geweberegeneration kaum an.",
        text: "Hier setzt **Sculptra®** an: Der Premium-Biostimulator basiert auf biokompatibler, resorbierbarer **Poly-L-Milchsäure (PLLA)**. In der Praxis MedEsthec in Zürich Seefeld injiziert Dipl. Arzt Awad Abuawad Sculptra® tief in die subkutanen Schichten. Dort lösen die PLLA-Mikropartikel eine gezielte Kollagen-Neogenese aus. Über die folgenden Wochen bildet Ihr Körper ein dichtes, natürliches Kollagengerüst. Das Gesicht erhält schrittweise jugendliche Frische, Spannkraft und Festigkeit zurück — dezent, harmonisch und bis zu 2 Jahre haltbar.",
      }}
      zones={{
        title: "Indikationen für Sculptra®",
        items: [
          { title: "Wangen & Schläfen (Volumenaufbau)", desc: "Gleichmässiger Aufbau verlorener Gesichtsvolumina bei hohl wirkenden Wangen ab CHF 690.–.", price: "ab CHF 690.– (1 Vial)" },
          { title: "Jawline & Hängebäckchen", desc: "Straffung der unteren Gesichtskontur durch Festigung des Gewebenetzes ab CHF 690.–.", price: "ab CHF 690.–" },
          { title: "Full Face Beautification (2 Vials)", desc: "Ganzheitliche Kollagenstimulation für das gesamte Gesicht im Vorteilspaket.", price: "CHF 1'200.– (2 Vials)" },
          { title: "Dekolleté & Hände", desc: "Tiefenregeneration sonnengeschädigter Haut an Hals, Dekolleté und Händen ab CHF 690.–.", price: "ab CHF 690.–" },
        ],
      }}
      steps={{
        title: "Der Ablauf Ihrer Sculptra®-Behandlung",
        items: [
          { title: "Anatomische Planung", desc: "Analyse der Gewebedicke und Festlegung der Vektoren für die Injektion." },
          { title: "Schonende Vorbereitung", desc: "Rekonstitution des PLLA-Präparats mit sterilem Wasser und Lidocain zur Schmerzfreiheit." },
          { title: "Fächerinjektion mit Kanüle", desc: "Präzises Einbringen der PLLA-Mikropartikel in die tiefe Dermis mit stumpfer Spezialkanüle." },
          { title: "5-5-5 Massageregel", desc: "Ausführliche Anleitung zur Eigenmassage (5 Minuten, 5x täglich, für 5 Tage)." },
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
        { label: "Wirkstoff", val: "Poly-L-Milchsäure (PLLA)" },
        { label: "Wirkungsdauer", val: "Bis zu 2 Jahre" },
        { label: "Preise", val: "1 Vial CHF 690.– / 2 Vials CHF 1'200.–" },
        { label: "Ausfallzeit", val: "1–2 Tage (leichte Schwellung)" },
      ]}
      faqs={[
        { q: "Was kostet eine Sculptra®-Behandlung in Zürich?", a: "1 Vial Sculptra® kostet bei MedEsthec CHF 690.–. Für eine umfassende Gesichtsbehandlung bieten wir 2 Vials für CHF 1'200.– an." },
        { q: "Wann sind die Ergebnisse sichtbar?", a: "Sculptra® ist kein Sofort-Filler. Nach der Injektion wird die Trägerflüssigkeit nach wenigen Tagen resorbiert. Das eigentliche Ergebnis baut sich über 6 bis 12 Wochen durch körpereigene Kollagenbildung auf und verbessert sich stetig." },
        { q: "Wie lange hält die Wirkung von Sculptra® an?", a: "Klinische Studien belegen eine Haltbarkeit von bis zu 2 Jahren oder länger, da das neu gebildete Kollagengerüst natürlicher Teil Ihres Bindegewebes bleibt." },
        { q: "Wie viele Sitzungen werden empfohlen?", a: "In der Regel werden 2 bis 3 Sitzungen im Abstand von 6 bis 8 Wochen empfohlen, abhängig vom Grad des Volumenverlusts." },
        { q: "Warum ist die 5-5-5 Massage nach der Behandlung so wichtig?", a: "Die Massage (5 Minuten lang, 5 Mal am Tag, für 5 Tage) stellt sicher, dass sich die PLLA-Mikropartikel vollkommen gleichmässig im Gewebe verteilen und verhindert Knötchenbildung." },
      ]}
    />
  );
}
