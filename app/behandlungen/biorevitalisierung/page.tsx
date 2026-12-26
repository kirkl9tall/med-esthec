import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="biorevitalisierung"
      tag="Tiefenhydratation & Skinbooster"
      title="Biorevitalisierung & Skinbooster in Zürich Seefeld"
      intro="Tiefenwirksame Feuchtigkeitsversorgung und biologische Hautregeneration mit unvernetzter Hyaluronsäure, Aminosäuren und Antioxidantien. Dipl. Arzt Awad Abuawad schenkt Ihrer Haut neue Frische, Elastizität und jugendlichen Glow."
      photo="/biorevitalisierung.webp"
      about={{
        lead: "Trockene Heizungsluft, UV-Strahlung, Umweltstress und der natürliche Alterungsprozess entziehen der Haut wertvolle Feuchtigkeit. Während oberflächliche Cremes die Hautbarriere kaum durchdringen können, schleust die Biorevitalisierung hochreine, unvernetzte Hyaluronsäure direkt in die mittlere Dermis ein. Dort bindet sie das Tausendfache ihres Eigengewichts an Wasser und polstert knittrige Hautstrukturen von innen heraus auf.",
        text: "In unserer Praxis an der Seefeldstrasse 187 in Zürich setzen wir modernste Skinbooster und Biorevitalisierer ein (darunter Profhilo® und Neauvia Hydrodeluxe). Diese Präparate spenden nicht nur intensive Feuchtigkeit, sondern regen die Fibroblasten zur Neubildung von Kollagen und Elastin an. Das Resultat ist ein sichtbar verfeinertes Hautbild, glattere Knitterfältchen und ein unvergleichlicher, natürlicher Teint ohne Volumenveränderung des Gesichts.",
      }}
      zones={{
        title: "Anwendungsbereiche der Biorevitalisierung",
        items: [
          { title: "Gesicht & Knitterfältchen", desc: "Intensiver Feuchtigkeitskick für feine Linien an Wangen, Stirn und perioralen Knitterfalten ab CHF 300.–.", price: "ab CHF 300.–" },
          { title: "Hals & Platysma", desc: "Glättung feiner Querfalten und Revitalisierung dünner, feuchtigkeitsarmer Halshaut ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "Dekolleté Straffung", desc: "Reduktion sonnenbedingter Knitterfältchen und Festigung des Dekolleté-Gewebes ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "Handrücken-Verjüngung", desc: "Hydratation und Aufpolsterung dünner werdender Haut an den Handrücken ab CHF 300.–.", price: "ab CHF 300.–" },
        ],
      }}
      steps={{
        title: "Ablauf der Skinbooster-Behandlung bei MedEsthec",
        items: [
          { title: "Hautreinigung & Betäubung", desc: "Gründliche Desinfektion und Auftragen einer feinen Anästhesiecreme für eine schmerzfreie Behandlung." },
          { title: "Mikro-Injektionstechnik", desc: "Präzise Verteilung von Mikro-Depots in die Dermis mit ultrafeinen Nadeln oder BAP-Technik (Profhilo)." },
          { title: "Sanfte Einarbeitung & Kühlung", desc: "Leichte Massage zur optimalen Verteilung des Hyalurons und beruhigende Kältekompresse." },
          { title: "Pflege & UV-Schutz", desc: "Abschluss mit einer regenerierenden Hyaluron-Maske und medizinischem Sonnenschutz." },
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
        { label: "Schmerzen", val: "Minimal (Betäubungscreme)" },
        { label: "Ausfallzeit", val: "Keine (Quaddeln 12–24h)" },
        { label: "Preise", val: "ab CHF 300.– pro Sitzung" },
      ]}
      faqs={[
        { q: "Was ist der Unterschied zwischen Biorevitalisierung und Hyaluron-Fillern?", a: "Hyaluron-Filler bestehen aus vernetzter Hyaluronsäure und dienen dem gezielten Volumenaufbau (z.B. Lippen, Wangenknochen). Biorevitalisierer und Skinbooster bestehen aus unvernetzter oder schwach vernetzter Hyaluronsäure: Sie verändern keine Gesichtskonturen, sondern verbessern ausschliesslich die Hautqualität, Feuchtigkeit und Elastizität." },
        { q: "Wie viele Behandlungen sind für ein optimales Ergebnis nötig?", a: "Wir empfehlen eine initiale Aufbaukur von 2 bis 3 Behandlungen im Abstand von ca. 4 Wochen. Danach genügt eine Auffrischung alle 6 Monate, um das strahlende Hautbild dauerhaft zu bewahren." },
        { q: "Wann ist der Glow-Effekt sichtbar?", a: "Ein erster Frische-Effekt zeigt sich oft schon nach wenigen Tagen. Die maximale Feuchtigkeitsbindung und Kollagenstimulation entfaltet sich nach ca. 2 bis 4 Wochen." },
        { q: "Gibt es nach der Behandlung Ausfallzeiten?", a: "Nein, Sie sind sofort wieder gesellschaftsfähig. Kleine Quaddeln an den Einstichstellen bilden sich innerhalb von 12 bis 24 Stunden von selbst zurück." },
        { q: "Was kostet Biorevitalisierung in Zürich?", a: "Die Preise beginnen bei MedEsthec ab CHF 300.– pro Sitzung. Bei Profhilo® liegt der Sitzungspreis bei CHF 450.–." },
      ]}
    />
  );
}
