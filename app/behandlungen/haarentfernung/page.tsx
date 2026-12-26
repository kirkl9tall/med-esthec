import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="haarentfernung"
      tag="Dauerhafte Laser-Epilation"
      title="Dauerhafte Laser-Haarentfernung in Zürich Seefeld"
      intro="Seidenglatte Haut ohne ständiges Rasieren, Waxing oder eingewachsene Haare. Mit dem hochmodernen medizinischen Diodenlaser EpilMe (Neauvia) bietet MedEsthec an der Seefeldstrasse 187 sanfte, schmerzarme und dauerhafte Haarentfernung für alle Hauttypen."
      photo="/laser_haarentfernung.jpg"
      about={{
        lead: "Das regelmässige Entfernen lästiger Körperbehaarung durch Rasieren, Epilieren oder schmerzhaftes Waxing raubt viel Zeit und führt häufig zu juckenden Hautirritationen, Rasierpickeln und schmerzhaft eingewachsenen Haaren. Die moderne medizinische Laser-Haarentfernung setzt an der Wurzel des Problems an: Das hochenergetische Licht des Diodenlasers wird vom Melanin im Haarschaft absorbiert und in Wärme umgewandelt. Diese thermische Energie verödet die Haarwurzel und die Stammzellen des Follikels dauerhaft, ohne das umliegende Hautgewebe zu verletzen.",
        text: "In der Praxis MedEsthec in Zürich Seefeld setzen wir auf den medizinischen Hochleistungs-Diodenlaser EpilMe von Neauvia. Dank fortschrittlicher Kontaktkühlung an der Handstückspitze wird die Hautoberfläche während des gesamten Laserimpulses angenehm gekühlt, wodurch die Behandlung spürbar schmerzarm und selbst bei empfindlicher Haut hochkomfortabel ist. Unser Diodenlaser arbeitet mit optimierten Wellenlängen und eignet sich für alle Hauttypen (Fitzpatrick I bis VI) und nahezu alle Körperregionen.",
      }}
      zones={{
        title: "Beliebte Behandlungsareale & Preise",
        items: [
          { title: "Gesicht (Oberlippe / Kinn / Bartlinie)", desc: "Präzise Beseitigung von Damenbart oder störenden Haaren an Kinn und Wangen ab CHF 80.–.", price: "ab CHF 80.–" },
          { title: "Achseln (beidseits)", desc: "Schnelle, dauerhafte Glätte ohne Rasurbrand und Stoppeln. Behandlungsdauer ca. 10 Minuten ab CHF 120.–.", price: "CHF 120.–" },
          { title: "Bikinizone & Intimbereich (Hollywood)", desc: "Hygienische, sanfte Haarentfernung mit maximaler Rücksichtnahme auf sensible Haut ab CHF 160.–.", price: "ab CHF 160.–" },
          { title: "Beine (komplett) & Rücken", desc: "Grosse Areale bei Damen und Herren schnell und gleichmässig behandeln. Ganze Beine ab CHF 400.–.", price: "ab CHF 350.–" },
        ],
      }}
      steps={{
        title: "Ablauf der Laserbehandlung bei MedEsthec",
        items: [
          { title: "Haut- & Haaranalyse", desc: "Bestimmung von Hauttyp, Haardichte und Farbstruktur zur exakten Kalibrierung der Laserparameter." },
          { title: "Vorbereitung & Schutzbrille", desc: "Auftragen eines kühlenden Kontaktgels und Aufsetzen der medizinischen Laserschutzbrille." },
          { title: "Präzises Abfahren des Areals", desc: "Gleichmässiges Abgleiten des gekühlten Laserkopfs über das Behandlungsfeld mit kontinuierlicher Kontaktkühlung." },
          { title: "Beruhigende Nachpflege", desc: "Auftragen einer feuchtigkeitsspendenden, entzündungshemmenden Aloe-Vera-Pflege." },
        ],
      }}
      dos={[
        "Behandelte Hautareale mit milden, regenerierenden Feuchtigkeitscremes intensiv geschmeidig halten.",
        "Strikten Breitband-Sonnenschutz (SPF 50+) für mindestens 4 Wochen nach der Sitzung anwenden.",
        "Bei leichtem Hitzegefühl sanft mit kühlen, sauberen Kompressen oder Thermalwasserspray beruhigen.",
        "Viel Wasser trinken zur Beschleunigung der zellulären Regeneration und Kollagenbildung.",
      ]}
      donts={[
        "Keine direkten Sonnenbäder oder Solariumbesuche für mindestens 4 Wochen vor und nach der Sitzung.",
        "In den ersten 24 bis 48 Stunden kein Make-up auf gereizte Hautpartien auftragen.",
        "Keine aggressiven Peelings, Fruchtsäuren oder Retinoide für 7 bis 10 Tage verwenden.",
        "Mögliche feine Mikroschüppchen oder Krüstchen keinesfalls abkratzen oder reiben.",
      ]}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Technologie", val: "Medizinischer Diodenlaser EpilMe" },
        { label: "Dauer", val: "15 bis 60 Minuten (arealabhängig)" },
        { label: "Sitzungen", val: "6–8 im Abstand von 4–8 Wochen" },
        { label: "Preise", val: "ab CHF 80.– pro Sitzung" },
        { label: "Schmerzen", val: "Sehr gering (Kontaktkühlung)" },
      ]}
      faqs={[
        { q: "Wie viele Sitzungen sind für eine dauerhafte Haarentfernung nötig?", a: "Da der Laser nur Haare in der aktiven Wachstumsphase (Anagenphase) dauerhaft zerstören kann, sind in der Regel 6 bis 8 Sitzungen im Abstand von 4 bis 8 Wochen erforderlich, um bis zu 95 % aller Haare dauerhaft zu entfernen." },
        { q: "Ist die Behandlung mit dem EpilMe Diodenlaser schmerzhaft?", a: "Dank der integrierten Hochleistungs-Kontaktkühlung ist die Behandlung sehr schmerzarm. Die meisten Patienten spüren lediglich ein leichtes Prickeln oder kurze Wärmeimpulse." },
        { q: "Was muss ich vor der Laserbehandlung beachten?", a: "Das Behandlungsareal sollte ca. 24 Stunden vor dem Termin gründlich rasiert werden. Mindestens 3 bis 4 Wochen vor der Behandlung sollten Sie auf Zupfen, Epilieren oder Waxing verzichten, damit die Haarwurzel intakt ist. Auch intensive Sonnenbäder und Solariumbesuche sollten vermieden werden." },
        { q: "Kommen die Haare nach einigen Jahren wieder zurück?", a: "Haarfollikel, die durch den Diodenlaser zerstört wurden, können keine Haare mehr produzieren. Das Ergebnis ist dauerhaft. Gelegentlich können durch hormonelle Umstellungen (z.B. Schwangerschaft, Wechseljahre) neue, feine Härchen aktiviert werden, die mit einer einzelnen Refresher-Sitzung rasch entfernt werden." },
        { q: "Was kostet Laser-Haarentfernung bei MedEsthec?", a: "Kleine Zonen wie die Oberlippe kosten ab CHF 80.–, Achseln CHF 120.–, Bikinizone ab CHF 160.– und ganze Beine CHF 400.– pro Sitzung. Bei Buchung eines 5er- oder 8er-Pakets profitieren Sie von attraktiven Paketpreisen." },
      ]}
    />
  );
}
