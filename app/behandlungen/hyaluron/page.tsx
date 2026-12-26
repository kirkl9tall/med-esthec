import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="hyaluron"
      tag="Volumen & Konturierung"
      title="Hyaluronsäure-Filler in Zürich Seefeld"
      intro="Sinnliches Lippenvolumen, scharfe Jawline-Konturen und harmonischer Wangenaufbau mit Premium-Hyaluronsäure an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad betont Ihre natürliche Schönheit mit höchster Präzision und Sicherheit."
      photo="/hyaluron.jpg"
      about={{
        lead: "Hyaluronsäure ist ein körpereigenes Polysaccharid, das im Bindegewebe wie ein natürlicher Wasserspeicher wirkt und der Haut Straffheit, Volumen und Frische verleiht. Ab dem 25. Lebensjahr nimmt die körpereigene Hyaluronsynthese kontinuierlich ab: Die Lippen verlieren an Fülle und Kontur, die Wangenpartie sinkt allmählich nach unten ab und es bilden sich tiefere Schatten wie die Nasolabialfalte oder die Tränenfurche unter den Augen.",
        text: "In der Praxis MedEsthec in Zürich Seefeld setzen wir ausschliesslich auf hochreine, biokompatible Premium-Filler führender Hersteller (Juvéderm®, Restylane®, Belotero®, Neauvia). Dipl. Arzt Awad Abuawad versteht die Gesichtsarchitektur bis ins kleinste Detail: Statt unnatürliches Volumen aufzuschwemmen, wird der Filler mit feinsten Mikronadeln und atraumatischen Pix'L-Kanülen exakt dort platziert, wo jugendliche Stützstrukturen verloren gegangen sind. Das Resultat ist ein frisches, harmonisches und perfekt proportioniertes Aussehen.",
      }}
      zones={{
        title: "Zentrale Anwendungsbereiche von Hyaluron",
        items: [
          { title: "Lippenunterspritzung & French Lip", desc: "Natürliche Fülle, Definition des Amorbogens und Anhebung der Mundwinkel ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "Wangenaufbau & Midface Lift", desc: "Wiederherstellung von Projektion und Volumen an den Jochbeinen ab CHF 750.–.", price: "ab CHF 750.–" },
          { title: "Jawline Konturierung & Kinnaufbau", desc: "Schärfung der Kieferkante und Profilharmonisierung ab CHF 800.–.", price: "ab CHF 800.–" },
          { title: "Tränenfurche & Augenringe", desc: "Sanftes Auffüllen müder Schatten unter den Augen ab CHF 550.–.", price: "CHF 550.–" },
        ],
      }}
      steps={{
        title: "Der Ablauf Ihrer Hyaluron-Behandlung",
        items: [
          { title: "Ärztliche Gesichtsanalyse", desc: "Präzise Beurteilung von Knochenstruktur, Weichteilen und Mimik." },
          { title: "Schonende Betäubung", desc: "Auftragen einer Anästhesiecreme; die Filler enthalten zudem schmerzstillendes Lidocain." },
          { title: "Präzise Injektionstechnik", desc: "Gleichmässiges Platzieren des Hyalurons mit feinsten Nadeln oder stumpfer Kanüle." },
          { title: "Sanfte Modellage & Kühlung", desc: "Abschliessende Formung des Gels und beruhigende Kältebehandlung." },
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
        { label: "Präparate", val: "Premium-Hyaluron (FDA/CE zertifiziert)" },
        { label: "Dauer", val: "ca. 30–45 Minuten" },
        { label: "Preise", val: "ab CHF 450.– (1,0 ml)" },
        { label: "Haltbarkeit", val: "9 bis 18 Monate" },
      ]}
      faqs={[
        { q: "Wie viel kostet eine Hyaluron-Behandlung bei MedEsthec?", a: "Lippenunterspritzungen und Faltenkorrekturen mit 1,0 ml Premium-Hyaluron beginnen ab CHF 450.–. Wangenaufbau beginnt ab CHF 750.–, Jawline-Konturierung ab CHF 800.– und die Tränenfurche bei CHF 550.–." },
        { q: "Wie lange hält das Hyaluron-Ergebnis an?", a: "An den Lippen hält das Volumen zwischen 6 und 9 Monaten, im Bereich der Wangen, Jawline und Nasolabialfalten 12 bis 18 Monate, da der Körper das Gel langsam biologisch abbaut." },
        { q: "Ist die Behandlung schmerzhaft?", a: "Durch Betäubungscreme und das im Filler enthaltene Lidocain ist der Einstich kaum schmerzhaft. Die meisten Patientinnen empfinden nur einen leichten Druck." },
        { q: "Was passiert, wenn mir das Ergebnis nicht gefällt?", a: "Hyaluronsäure ist vollständig reversibel. Im Notfall oder bei Korrekturwunsch kann der Filler mit dem Enzym Hylase (Hyaluronidase) innerhalb von Stunden spurlos aufgelöst werden." },
        { q: "Welche Ausfallzeiten entstehen?", a: "Es entstehen praktisch keine Ausfallzeiten. Leichte Schwellungen an den Lippen klingen nach 1 bis 2 Tagen ab." },
      ]}
    />
  );
}
