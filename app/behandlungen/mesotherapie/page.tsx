import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="mesotherapie"
      tag="Hautverjüngung & Haarwachstum"
      title="Mesotherapie in Zürich Seefeld"
      intro="Individuell abgestimmte Wirkstoffcocktails aus unvernetzter Hyaluronsäure, Vitaminen, Antioxidantien und Peptiden für maximale Tiefenhydratation und gesundes Haarwachstum. Dipl. Arzt Awad Abuawad bei MedEsthec an der Seefeldstrasse 187."
      photo="/mesotherapie.jpeg"
      about={{
        lead: "Die Mesotherapie ist eine faszinierende französische Behandlungsmethode, die auf dem Prinzip 'wenig, selten, am richtigen Ort' basiert. Statt hochkonzentrierte Wirkstoffe oberflächlich auf die Haut aufzutragen, werden massgeschneiderte Nährstoffmischungen mit mikrofeinen Einstichen direkt in die Übergangszone zwischen Epidermis und Dermis eingeschleust.",
        text: "In unserer Praxis an der Seefeldstrasse 187 in Zürich Seefeld setzen wir die Mesotherapie sowohl zur Gesichtsverjüngung (**Mesolift / MesoGlow**) als auch gegen diffusen oder hormonellen Haarausfall (**MesoHair**) ein. Die feinen Mikroinjektionen stimulieren einerseits die Mikrozirkulation und die körpereigene Kollagenbildung, andererseits versorgen sie die Zellen und Haarwurzeln mit genau den Bausteinen, die für gesundes Zellwachstum erforderlich sind. Das Hautbild wirkt nach einer Behandlungskur unvergleichlich prall, glatt und vital.",
      }}
      zones={{
        title: "Indikationen für Mesotherapie",
        items: [
          { title: "MesoGlow & Gesichtskur", desc: "Frische-Kick für müde, fahle Haut mit Hyaluron, Vitamin C und Coenzymen ab CHF 300.–.", price: "CHF 300.–" },
          { title: "Hals & Dekolleté Glättung", desc: "Verbesserung der Hautfestigkeit und Beseitigung feiner Knitterfalten ab CHF 300.–.", price: "CHF 300.–" },
          { title: "MesoHair gegen Haarausfall", desc: "Gezielte Nährstoffversorgung der Haarfollikel zur Stimulation des Haarwachstums ab CHF 300.–.", price: "CHF 300.–" },
          { title: "3er-Kur Vorteilspaket", desc: "Empfohlene Kurbehandlung für nachhaltige Haut- oder Haarregeneration zum Sparpreis.", price: "CHF 800.– (3x)" },
        ],
      }}
      steps={{
        title: "Behandlungsablauf bei MedEsthec Zürich",
        items: [
          { title: "Diagnostik & Cocktail-Auswahl", desc: "Individuelle Zusammenstellung der Vitamine, Aminosäuren und Hyaluronsäure." },
          { title: "Desinfektion & Betäubung", desc: "Auftragen einer schmerzstillenden Creme für maximalen Behandlungskomfort." },
          { title: "Mikro-Punktinjektionen", desc: "Schnelle, oberflächliche Injektionen mit ultrafeinen Nadeln in das Behandlungsfeld." },
          { title: "Beruhigende Maske", desc: "Abschliessende Kühlung und entzündungshemmende Feuchtigkeitspflege." },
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
        { label: "Dauer", val: "ca. 30–45 Minuten" },
        { label: "Einzelsitzung", val: "CHF 300.–" },
        { label: "3er-Kur", val: "CHF 800.–" },
        { label: "Ausfallzeit", val: "Keine" },
      ]}
      faqs={[
        { q: "Was kostet Mesotherapie bei MedEsthec in Zürich?", a: "Eine Einzelsitzung für Gesicht, Hals oder Kopfhaut kostet CHF 300.–. Eine empfohlene 3er-Kur bieten wir für CHF 800.– an." },
        { q: "Wie hilft MesoHair gegen Haarausfall?", a: "MesoHair schleust Vitamine der B-Gruppe, Zink, Aminosäuren und haarwuchsfördernde Peptide direkt an die Haarwurzeln. Dies stoppt den Haarausfall, stärkt die Haarstruktur und regt inaktive Follikel wieder zum Wachstum an." },
        { q: "Ist die Behandlung schmerzhaft?", a: "Dank modernster Mikro-Nadeln und Betäubungscreme ist die Behandlung sehr gut verträglich und schmerzarm." },
        { q: "Wie viele Sitzungen sind für sichtbare Resultate nötig?", a: "Für die Haut empfehlen wir eine Serie von 3 bis 4 Sitzungen alle 2 bis 3 Wochen. Bei Haarausfall sind meist 4 bis 6 Sitzungen ideal." },
        { q: "Gibt es Ausfallzeiten?", a: "Nein, Sie sind sofort wieder gesellschaftsfähig. Leichte Rötungen klingen nach wenigen Stunden ab." },
      ]}
    />
  );
}
