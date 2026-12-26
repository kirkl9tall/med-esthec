import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="falten"
      tag="Faltenglättung ohne OP"
      title="Faltenbehandlung ohne OP in Zürich Seefeld"
      intro="Ganzheitliche, schonende Faltenglättung mit Hyaluronsäure und Biostimulatoren an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad kombiniert modernste Verfahren für ein erholtes, natürliches Aussehen."
      photo="/beratung.webp"
      about={{
        lead: "Falten im Gesicht sind ein natürlicher Ausdruck des Lebens — doch ausgeprägte Falten oder hängende Mundwinkel lassen uns oft müde, gestresst oder mürrisch wirken, obwohl wir uns vital und voller Energie fühlen. Bei MedEsthec in Zürich Seefeld behandeln wir Falten, die durch Kollagen- und Volumenverlust entstehen, differenziert und zielgerichtet.",
        text: "Mit feuchtigkeitsspendenden Hyaluronsäure-Fillern glätten wir Linien sanft und stellen verloren gegangene Konturen wieder her. Unter der ärztlichen Leitung von Dipl. Arzt Awad Abuawad steht Ihre natürliche Ausstrahlung an erster Stelle. Sie wirken erholt und vital — vollkommen authentisch und ohne chirurgischen Eingriff.",
      }}
      zones={{
        title: "Massgeschneiderte Behandlungsmethoden",
        items: [
          { title: "Nasolabial- & Marionettenfalten", desc: "Volumenunterstützung mit Hyaluron-Fillern zur Beseitigung müder Schatten um den Mund ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Skinbooster", desc: "Unvernetzte Hyaluronsäure spendet der Haut Feuchtigkeit und glättet feine Knitterfältchen ab CHF 300.–.", price: "ab CHF 300.–" },
          { title: "Biostimulatoren", desc: "Stimulation der körpereigenen Kollagenbildung mit Sculptra® oder Juläine ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Endolifting Laser", desc: "Straffung von erschlafftem Gewebe an Kinn und Hals mit mikroskopischer Laserfaser ohne Skalpell ab CHF 1'400.–.", price: "ab CHF 1'400.–" },
        ],
      }}
      steps={{
        title: "Behandlungsablauf bei Dipl. Arzt Awad Abuawad",
        items: [
          { title: "Ärztliche Faltenanalyse", desc: "Begutachtung des Gesichts zur Unterscheidung der Faltentypen." },
          { title: "Individueller Behandlungsplan", desc: "Festlegung der geeigneten Methode und transparente Kostenaufklärung." },
          { title: "Schonende Behandlung", desc: "Durchführung der gemeinsam gewählten Behandlung durch den Arzt." },
          { title: "14-Tage-Kontrolle", desc: "Kostenlose Nachkontrolle zur Überprüfung des Behandlungsergebnisses." },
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
        { label: "Methoden", val: "Hyaluron, Biostimulatoren, Laser" },
        { label: "Preise", val: "Hyaluron ab CHF 450.–" },
        { label: "Ausfallzeit", val: "Keine" },
      ]}
      faqs={[
        { q: "Was kostet eine Faltenbehandlung in Zürich?", a: "Faltenauffüllungen mit Hyaluronsäure beginnen ab CHF 450.–." },
        { q: "Wann wird Hyaluron zur Faltenbehandlung eingesetzt?", a: "Hyaluron wird bei statischen Falten und Gewebeverlusten im mittleren und unteren Gesichtsbereich eingesetzt (Nasolabialfalten, Mundwinkel, Lippen)." },
        { q: "Wann ist das Ergebnis sichtbar und wie lange hält es?", a: "Hyaluron-Ergebnisse sind sofort sichtbar und halten 9 bis 18 Monate." },
        { q: "Gibt es nach der Faltenbehandlung Ausfallzeiten?", a: "Nach einer Behandlung mit Hyaluronsäure sind Sie in der Regel sofort wieder gesellschaftsfähig. Kleine Rötungen klingen nach 1 bis 2 Stunden ab." },
      ]}
    />
  );
}
