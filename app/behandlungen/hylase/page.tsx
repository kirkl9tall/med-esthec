import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="hylase"
      tag="Filler-Korrektur & Notfallmanagement"
      title="Hylase (Hyaluronidase) — Filler-Korrektur in Zürich Seefeld"
      intro="Sichere und schnelle Auflösung unvollkommener, asymmetrischer oder überkorrigierter Hyaluronsäure-Filler mit dem Enzym Hyaluronidase an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad korrigiert Fremdbehandlungen mit höchster Expertise."
      photo="/hylase.jpg"
      about={{
        lead: "Die steigende Beliebtheit von Hyaluronsäure-Unterspritzungen führt leider auch zu einer Zunahme unbefriedigender Ergebnisse: knötchenartige Verhärtungen, sichtbare Wülste, Asymmetrien an den Lippen, der gefürchtete Tyndall-Effekt (bläuliches Durchschimmern oberflächlich platzierter Filler) oder ein unnatürlich aufgedunsenes Gesicht ('Pillow Face'). In seltenen Fällen kann es bei fehlerhafter Injektionstechnik sogar zu Gefässkompressionen kommen, die sofortiges medizinisches Handeln erfordern.",
        text: "In unserer Zürcher Fachpraxis MedEsthec bieten wir mit **Hylase (Hyaluronidase)** ein hochwirksames Gegenmittel. Hyaluronidase ist ein natürliches Enzym, das die Vernetzung von Hyaluronsäure gezielt spaltet und den Filler innerhalb von 24 bis 48 Stunden vollständig auflöst. Praxisleiter Dipl. Arzt Awad Abuawad dosiert das Enzym mikrofein, sodass entweder das gesamte Fremdmaterial oder nur störende Teilbereiche schonend entfernt werden können.",
      }}
      zones={{
        title: "Indikationen für den Einsatz von Hylase",
        items: [
          { title: "Korrektur von Schlauchbootlippen", desc: "Auflösung von überschüssigem Hyaluron, Wülsten über dem Lippenrand und Knötchen ab CHF 200.–.", price: "ab CHF 200.–" },
          { title: "Behandlung des Tyndall-Effekts", desc: "Entfernung von bläulich schimmerndem, zu oberflächlich injiziertem Filler an der Tränenfurche ab CHF 250.–.", price: "ab CHF 250.–" },
          { title: "Korrektur von Asymmetrien", desc: "Präzises Angleichen ungleichmässiger Wangen- oder Jawline-Filler ab CHF 250.–.", price: "ab CHF 250.–" },
          { title: "Medizinisches Notfallmanagement", desc: "Sofortige Injektion bei Durchblutungsstörungen oder Gefässverschlüssen durch Fremdinjektionen.", price: "Notfall" },
        ],
      }}
      steps={{
        title: "Ablauf der Hylase-Behandlung bei MedEsthec",
        items: [
          { title: "Befundung & Allergietest", desc: "Genaue Palpation des Knötchens oder Areals sowie ein kleiner Allergietest am Unterarm." },
          { title: "Exakte Dosierungsberechnung", desc: "Bestimmung der minimal nötigen Enzymeinheiten (IU), um gezielt nur den Filler abzubauen." },
          { title: "Punktgenaue Injektion", desc: "Injektion der Hyaluronidase direkt in das störende Hyaluron-Depot mit feinsten Nadeln." },
          { title: "Kontrolle & Neumodellage", desc: "Kontrolltermin nach 7 Tagen; eine Neuunterspritzung ist nach 14 Tagen problemlos möglich." },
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
        { label: "Wirkstoff", val: "Hyaluronidase (Hylase)" },
        { label: "Wirkungseintritt", val: "Sofort (Endstand nach 24–48h)" },
        { label: "Preise", val: "ab CHF 200.–" },
        { label: "Neuaufbau möglich", val: "nach 10–14 Tagen" },
      ]}
      faqs={[
        { q: "Wie schnell wirkt Hylase?", a: "Hyaluronidase beginnt unmittelbar nach der Injektion mit dem Abbau der Hyaluronsäure. Erste Erweichungen spürt man nach wenigen Stunden; der vollständige Abbauprozess ist nach ca. 24 bis 48 Stunden abgeschlossen." },
        { q: "Baut Hylase auch mein körpereigenes Hyaluron ab?", a: "Hylase spaltet vorrangig das künstlich eingebrachte, konzentrierte Hyaluron-Gel. Sollten geringe Mengen körpereigenen Hyalurons mit abgebaut werden, bildet der Körper diesen natürlichen Stoff innerhalb von wenigen Tagen vollständig wieder nach." },
        { q: "Was kostet eine Hylase-Behandlung in Zürich?", a: "Die Kosten beginnen ab CHF 200.– für kleinere Zonen wie Lippenknoten. Bei grösseren Arealen oder komplexen Korrekturen von Fremdbehandlungen liegt der Preis meist bei CHF 250.– bis CHF 350.–." },
        { q: "Wann kann ich nach Hylase wieder neue Lippen spritzen lassen?", a: "Wir empfehlen eine Wartezeit von mindestens 10 bis 14 Tagen, damit das Gewebe vollständig zur Ruhe kommt und keine Restenzyme mehr aktiv sind. Danach kann ein sauberer, ästhetischer Neuaufbau erfolgen." },
        { q: "Ist ein Allergietest vor Hylase zwingend erforderlich?", a: "Da Hyaluronidase ein tierisches oder rekombinantes Enzym ist, führen wir vor der Erstanwendung routinemässig einen kleinen Hauttest durch, um Überempfindlichkeiten sicher auszuschliessen." },
      ]}
    />
  );
}
