import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="radiofrequenz"
      tag="Nicht-invasive Gewebestraffung"
      title="Bipolare Radiofrequenz SECTUM in Zürich Seefeld"
      intro="Sanfte Hautstraffung und tiefe Kollagenneubildung ohne Nadeln, ohne Schmerzen und ohne Ausfallzeit. Mit dem High-End-Radiofrequenzsystem SECTUM (Neauvia) festigt Dipl. Arzt Awad Abuawad Ihr Gewebe an der Seefeldstrasse 187."
      photo="/radiofrequenz.jpg"
      about={{
        lead: "Im Laufe der Zeit verliert das Kollagengerüst der Haut an Elastizität: Die Fasern leiern aus, das Gewebe folgt der Schwerkraft und verliert seine jugendliche Festigkeit. Für alle Patientinnen und Patienten, die vor Nadeln oder operativen Eingriffen zurückschrecken, bietet die bipolare Radiofrequenztherapie eine hochmoderne, wissenschaftlich anerkannte Lösung.",
        text: "In der Praxis MedEsthec in Zürich Seefeld arbeiten wir mit dem innovativen System **SECTUM von Neauvia**. Die bipolare Radiofrequenz erwärmt die tieferen Haut- und Bindegewebsschichten kontrolliert auf 41 bis 43 °C. Diese therapeutische Tiefenwärme bewirkt zweierlei: Einen sofortigen 'Collagen Shrinking'-Effekt (Straffung bestehender Fasern) sowie eine langanhaltende Stimulation der Fibroblasten zur Neubildung von frischem Kollagen und Elastin. Das Ergebnis ist eine fühlbar straffere Haut und gefestigte Konturen ohne jegliche Schonzeit.",
      }}
      zones={{
        title: "Behandlungsareale für Radiofrequenz SECTUM",
        items: [
          { title: "Gesichtsstraffung & Wangenlift", desc: "Festigung erschlaffter Wangenpartien und Anhebung der Jawline ohne Nadeln ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "Hals & Doppelkinn Konturierung", desc: "Schonende Schrumpfung schlaffer Haut am Hals und unter dem Kinn ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "Augenbereich & Tränensäcke", desc: "Glättung feiner Knitterfalten und Festigung der empfindlichen Lidhaut ab CHF 300.–.", price: "ab CHF 300.–" },
          { title: "3er-Kur Vorteilspaket", desc: "Empfohlener Zyklus für maximale Kollagenreorganisation zum Paketpreis.", price: "CHF 900.– (3x)" },
        ],
      }}
      steps={{
        title: "Der Ablauf Ihrer Radiofrequenz-Sitzung",
        items: [
          { title: "Hautreinigung & Kontaktgel", desc: "Vorbereitung der Haut mit einem speziellen leitenden Glycerin-Gel." },
          { title: "Kontrollierte Erwärmung", desc: "Sanftes Abgleiten des ergonomischen Handstücks mit ständiger Infrarot-Temperaturmessung." },
          { title: "Tiefenwirkung", desc: "Angenehme Wärme für ca. 20 bis 30 Minuten; von Patienten oft wie eine 'Hot-Stone-Massage' empfunden." },
          { title: "Beruhigende Abschlusspflege", desc: "Entfernen des Gels und Auftragen einer nährenden Feuchtigkeitsmaske." },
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
        { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
        { label: "Technologie", val: "Bipolare Radiofrequenz SECTUM" },
        { label: "Dauer", val: "ca. 30–45 Minuten" },
        { label: "Schmerzen", val: "Keine (angenehme Wärme)" },
        { label: "Preise", val: "ab CHF 350.– (3er-Kur CHF 900.–)" },
      ]}
      faqs={[
        { q: "Was kostet die Radiofrequenz-Behandlung bei MedEsthec?", a: "Eine Einzelsitzung für Gesicht oder Hals beginnt ab CHF 350.–. Eine empfohlene 3er-Kur bieten wir für CHF 900.– an." },
        { q: "Ist die Behandlung schmerzhaft?", a: "Nein, ganz im Gegenteil: Die Behandlung ist vollkommen schmerzfrei und wird von den meisten Patientinnen als sehr angenehm und entspannend empfunden." },
        { q: "Wie viele Sitzungen sind für ein dauerhaftes Ergebnis nötig?", a: "Wir empfehlen eine Kur von 3 bis 6 Sitzungen im Abstand von jeweils 1 bis 2 Wochen. Zur Erhaltung genügt eine Auffrischung alle 3 bis 6 Monate." },
        { q: "Gibt es Ausfallzeiten?", a: "Nein, es gibt keinerlei Ausfallzeit. Die Haut kann direkt nach der Behandlung leicht rosig durchblutet sein, was nach 30 bis 60 Minuten vollständig abklingt." },
        { q: "Für wen ist SECTUM besonders geeignet?", a: "Ideal für Personen mit beginnender bis mittlerer Gewebeerschlaffung an Wangen, Hals, Augen oder Doppelkinn, die eine nadelfreie, sanfte Methode bevorzugen." },
      ]}
    />
  );
}
