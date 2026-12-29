import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="prp"
      tag="100% Biologische Eigenbluttherapie"
      title="PRP Eigenbluttherapie in Zürich Seefeld"
      intro="Regeneration aus eigener Kraft: Die PRP-Therapie (Platelet-Rich Plasma / Vampir-Lifting) nutzt konzentrierte Thrombozyten und körpereigene Wachstumsfaktoren für strahlende Haut und volles Haar. Dipl. Arzt Awad Abuawad bei MedEsthec an der Seefeldstrasse 187."
      photo="/prp-before-after.webp"
      about={{
        lead: "Die PRP-Therapie (Platelet-Rich Plasma), im Volksmund oft als 'Vampir-Lifting' bezeichnet, ist eine der faszinierendsten Methoden der regenerativen Medizin. Das Geheimnis liegt in Ihrem eigenen Blut: Blutplättchen (Thrombozyten) enthalten hunderte bioaktive Proteine und Wachstumsfaktoren (darunter PDGF, TGF-beta, VEGF und EGF), die im Körper für Wundheilung, Gefässneubildung und Zellregeneration verantwortlich sind.",
        text: "In unserer Zürcher Praxis MedEsthec entnehmen wir Ihnen eine kleine Menge Blut und zentrifugieren es in einem zertifizierten Schweizer Spezialröhrchen. Das hochkonzentrierte Blutplasma wird anschliessend von Dipl. Arzt Awad Abuawad mit mikrofeinen Nadeln in Gesicht, Hals oder die Kopfhaut injiziert. Da es sich um 100 % körpereigenes Material handelt, sind allergische Reaktionen oder Fremdkörperunverträglichkeiten vollkommen ausgeschlossen. Die Haut gewinnt spürbar an Dichte, Elastizität und jugendlicher Frische; an der Kopfhaut werden geschwächte Haarwurzeln revitalisiert.",
      }}
      zones={{
        title: "Anwendungsbereiche der PRP-Therapie",
        items: [
          { title: "Vampir-Lifting Gesicht (Full Face)", desc: "Ganzheitliche Hautverjüngung, Glättung feiner Fältchen und Porenverfeinerung ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "PRP gegen Haarausfall (Kopfhaut)", desc: "Revitalisierung inaktiver Haarfollikel und Stopp des Haarverlusts ab CHF 350.–.", price: "ab CHF 350.–" },
          { title: "Hals & Dekolleté Regeneration", desc: "Biologische Straffung und Festigung dünner Hautstrukturen ab CHF 400.–.", price: "ab CHF 400.–" },
          { title: "Augenringe & Tränenfurche", desc: "Aufhellung dunkler Schatten und Festigung feiner Knitterhaut unter den Augen ab CHF 350.–.", price: "ab CHF 350.–" },
        ],
      }}
      steps={{
        title: "Ablauf der PRP-Behandlung bei MedEsthec",
        items: [
          { title: "Blutentnahme", desc: "Schonende Entnahme von ca. 10 bis 15 ml Venenblut in ein steriles Spezialröhrchen." },
          { title: "Zentrifugation", desc: "Hochgeschwindigkeits-Zentrifugation zur Trennung der roten Blutkörperchen vom thrombozytenreichen Plasma." },
          { title: "Präparation & Betäubung", desc: "Aktivierung des Plasmas und Vorbereitung des Behandlungsareals mit Anästhesiecreme." },
          { title: "Mikro-Injektion", desc: "Gezielte Injektion des Plasmas in die Dermis oder Haarfollikel. Dauer ca. 20 Minuten." },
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
        { label: "Material", val: "100 % körpereigenes Plasma" },
        { label: "Dauer", val: "ca. 45–60 Minuten" },
        { label: "Preise", val: "ab CHF 350.– (3er-Kur CHF 950.–)" },
        { label: "Ausfallzeit", val: "ca. 12–24 Stunden" },
      ]}
      faqs={[
        { q: "Was kostet eine PRP-Behandlung in Zürich bei MedEsthec?", a: "Eine PRP-Sitzung für das Gesicht oder die Kopfhaut kostet ab CHF 350.–. Ein empfohlenes 3er-Paket bieten wir für CHF 950.– an." },
        { q: "Gibt es bei PRP Risiken von Allergien?", a: "Nein, da es sich zu 100 % um Ihr eigenes Blutplasma handelt, gibt es keinerlei allergische Reaktionen oder Abstossungsrisiken." },
        { q: "Wie viele Behandlungen sind nötig?", a: "Wir empfehlen eine Initialkur von 3 Sitzungen im Abstand von jeweils 4 Wochen. Zur Aufrechterhaltung der Resultate genügt eine Auffrischung 1 bis 2 Mal pro Jahr." },
        { q: "Hilft PRP auch bei erblich bedingtem Haarausfall (androgenetische Alopezie)?", a: "Ja, wissenschaftliche Studien belegen, dass die Wachstumsfaktoren im PRP die Haarwurzeln reaktivieren, die Blutversorgung der Follikel verbessern und den Haarausfall bei Frauen und Männern effektiv verlangsamen oder stoppen können." },
        { q: "Gibt es Ausfallzeiten nach dem Vampir-Lifting?", a: "Minimale Schwellungen oder Rötungen klingen meist nach 12 bis 24 Stunden ab. Sie sind am Folgetag wieder voll gesellschaftsfähig." },
      ]}
    />
  );
}
