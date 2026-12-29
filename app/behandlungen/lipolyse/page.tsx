import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="lipolyse"
      tag="Injektionslipolyse / Fettabbau"
      title="Fett-weg-Spritze (Lipolyse) in Zürich Seefeld"
      intro="Gezielte, dauerhafte Beseitigung lokaler Fettpolster an Doppelkinn, Bauch, Flanken und Oberschenkeln ohne Operation und ohne Narben an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad konturiert Ihre Silhouette mit höchster Präzision."
      photo="/og-image.jpg"
      about={{
        lead: "Trotz gesunder Ernährung und regelmässigem Sport gibt es Fettpölsterchen, die genetisch bedingt allen Diätversuchen trotzen: das hartnäckige Doppelkinn, verschwimmende Kinnkonturen ('Jowls'), störende Fettansammlungen am Unterbauch oder die berüchtigten 'Reiterhosen' an den Oberschenkeln. Früher war eine operative Fettabsaugung (Liposuktion) mit Vollnarkose und Kompressionsmieder die einzige Option.",
        text: "In unserer Zürcher Praxis MedEsthec bieten wir mit der **Injektionslipolyse (Fett-weg-Spritze)** eine schonende, nicht-chirurgische Alternative. Unter der ärztlichen Leitung von Dipl. Arzt Awad Abuawad injizieren wir den natürlichen Wirkstoff Phosphatidylcholin (gewonnen aus der Sojabohne) in Kombination mit Desoxycholsäure direkt in das unerwünschte Fettgewebe. Die Zellwände der Adipozyten werden aufgelöst, und das verflüssigte Fett wird über das Lymphsystem und die Leber dauerhaft verstoffwechselt.",
      }}
      zones={{
        title: "Beliebte Behandlungsareale der Lipolyse",
        items: [
          { title: "Doppelkinn & Hängebäckchen", desc: "Schärfung der Kinn-Kiefer-Linie und dauerhafte Reduktion des Doppelkinns ab CHF 300.–.", price: "ab CHF 300.–" },
          { title: "Bauch & Unterbauchfett", desc: "Gezieltes Einschmelzen lokaler Pölsterchen für eine flachere Kontur ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Flanken & Love Handles", desc: "Harmonisierung der Taillen- und Hüftpartie ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Reiterhosen & Oberschenkel", desc: "Straffung und Glättung der äusseren und inneren Oberschenkelkonturen ab CHF 450.–.", price: "ab CHF 450.–" },
        ],
      }}
      steps={{
        title: "Ablauf der Lipolyse-Behandlung bei MedEsthec",
        items: [
          { title: "Präzise Arealmarkierung", desc: "Vermessung der Fettdicke und Einzeichnen des Injektionsrasters im Stehen." },
          { title: "Desinfektion & Kühlung", desc: "Schmerzarme Vorbereitung mit lokaler Kälteanästhesie." },
          { title: "Rasterförmige Injektion", desc: "Punktgenaues Einbringen des Wirkstoffs mit feinsten Spezialnadeln direkt in die Fettschicht." },
          { title: "Biologischer Fettabbau", desc: "Die Fettzellen lösen sich in den kommenden 4 bis 6 Wochen kontinuierlich auf." },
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
        { label: "Wirkstoff", val: "Phosphatidylcholin (PPC) & DOC" },
        { label: "Dauer", val: "ca. 20–30 Minuten" },
        { label: "Preise", val: "ab CHF 300.– pro Sitzung" },
        { label: "Ergebnis", val: "Dauerhaft (nach 4–6 Wochen)" },
      ]}
      faqs={[
        { q: "Was kostet die Fett-weg-Spritze bei MedEsthec Zürich?", a: "Kleine Zonen wie das Doppelkinn kosten ab CHF 300.– pro Sitzung. Grössere Körperzonen wie Bauch oder Flanken beginnen ab CHF 450.–. Bei Buchung einer 3er-Serie bieten wir attraktive Paketpreise." },
        { q: "Wie viele Sitzungen sind für ein gutes Ergebnis nötig?", a: "Je nach Ausprägung des Fettgewebes empfehlen wir 2 bis 4 Sitzungen im Abstand von jeweils 4 bis 6 Wochen." },
        { q: "Sind die Fettzellen dauerhaft weg?", a: "Ja. Zerstörte Fettzellen können sich nicht neu bilden. Bei stabilem Körpergewicht bleibt das Ergebnis der Konturierung dauerhaft erhalten." },
        { q: "Welche Nebenwirkungen können auftreten?", a: "Schwellung, Rötung und ein Gefühl wie Muskelkater für 2 bis 5 Tage sind eine normale, erwünschte Reaktion, die den Entzündungs- und Fettabbauprozess signalisiert." },
        { q: "Eignet sich die Lipolyse zur allgemeinen Gewichtsabnahme?", a: "Nein, die Fett-weg-Spritze ist kein Verfahren zur Gewichtsreduktion bei Adipositas, sondern dient ausschliesslich der gezielten Konturierung umschriebener Problemzonen." },
      ]}
    />
  );
}
