import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="beratung"
      tag="Ärztliche Diagnostik & Planung"
      title="Ärztliche Beratung für Ästhetische Medizin in Zürich"
      intro="Ausführliche Gesichtsanalyse, computergestützte Hautbefundung und die Entwicklung eines individuellen, evidenzbasierten Behandlungsplans an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad nimmt sich Zeit für Ihre Wünsche und Fragen."
      photo="/beratung.webp"
      about={{
        lead: "Der Schlüssel zu jedem herausragenden, natürlichen ästhetischen Ergebnis liegt in einer fundierten medizinischen Diagnostik. In der Praxis MedEsthec in Zürich Seefeld beginnt jede Behandlung mit einem persönlichen, vertraulichen Beratungsgespräch bei unserem Praxisleiter Dipl. Arzt Awad Abuawad. Wir hören Ihnen aufmerksam zu, analysieren Ihre Anliegen und prüfen gemeinsam, welche minimal-invasiven Verfahren am besten zu Ihren Vorstellungen und Ihrem Lebensstil passen.",
        text: "Viele Patientinnen und Patienten kommen mit konkreten Fragen zu uns: Eignet sich Hyaluron für meine Fältchen? Kann ein Endolifting mein Doppelkinn straffen, ohne dass ich mich unters Messer legen muss? Wie viele Sitzungen Lipolyse benötige ich für ein harmonisches Profil? In der Beratung klären wir diese Fragen offen, transparent und ohne Verkaufsdruck auf. Sollten Sie sich innerhalb von 30 Tagen für eine Behandlung entscheiden, wird die Beratungsgebühr von CHF 100.– zu 100 % angerechnet.",
      }}
      zones={{
        title: "Bestandteile des ärztlichen Beratungsgesprächs",
        items: [
          { title: "Ganzheitliche Gesichtsanalyse", desc: "Prüfung von Symmetrien und altersbedingten Volumenverlusten an Schläfen, Wangen und Jawline.", price: "CHF 100.–" },
          { title: "Dermatologische Hautstrukturanalyse", desc: "Beurteilung von Hautelastizität, Feuchtigkeitsgehalt, Porentiefe, Sonnenschäden und Fältchenbildung.", price: "Inklusive" },
          { title: "Individueller Behandlungsplan", desc: "Schrittweise Priorisierung sinnvoller Therapien (z.B. Kombination aus Skinboostern und Laser) mit Zeit- und Kostenrahmen.", price: "Inklusive" },
          { title: "Aufklärung über Risiken & Nachsorge", desc: "Detaillierte medizinische Information über Behandlungsablauf, Verhaltensempfehlungen und realistische Heilungsverläufe.", price: "Inklusive" },
        ],
      }}
      steps={{
        title: "Ablauf Ihres Beratungstermins in Zürich Seefeld",
        items: [
          { title: "Anamnese & Wunschaufnahme", desc: "Erfassung Ihrer medizinischen Vorgeschichte, Allergien und Ihrer persönlichen ästhetischen Zielvorstellungen." },
          { title: "Ärztliche Untersuchung", desc: "Detaillierte manuelle und visuelle Befundung der Gesichts- und Hautpartien in Ruhe und in Bewegung." },
          { title: "Therapiekonzept & Methodenvergleich", desc: "Vergleich verschiedener Behandlungsoptionen (z.B. Filler vs. Biostimulatoren vs. Laserstraffung)." },
          { title: "Transparenter Kostenvoranschlag", desc: "Klare Kostenübersicht in Schweizer Franken und Vereinbarung eines Wunschtermins ohne Hektik." },
        ],
      }}
      dos={[
        "Konsequente tägliche Einhaltung der empfohlenen Pflegeschritte (Reinigen, Peelen, Pflegen).",
        "Morgens als letzten Pflegeschritt immer Breitband-Sonnenschutz (SPF 50+) auftragen.",
        "Notieren Sie vor Ihrem Termin alle aktuellen Hautpflegeprodukte und Ihre ästhetischen Wünsche.",
        "Geduld bewahren: Die biologische Zellerneuerung und Gewebsregeneration benötigt ca. 6 bis 8 Wochen.",
      ]}
      donts={[
        "Medizinische Wirkstoffe (z.B. hochdosiertes Retinol) nicht unkontrolliert mit aggressiven Fremdmarken mischen.",
        "Vorübergehende Hautreaktionen (leichte Schuppung) nicht als Allergie missverstehen, sondern Rücksprache halten.",
        "Niemals auf Sonnenschutz verzichten, besonders während aktiver Zellerneuerungskuren.",
        "Keine voreiligen Behandlungsentscheidungen ohne vorherige fundierte ärztliche Aufklärung treffen.",
      ]}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
        { label: "Dauer", val: "ca. 30–45 Minuten" },
        { label: "Kosten", val: "CHF 100.– (wird angerechnet)" },
        { label: "Gültigkeit Anrechnung", val: "30 Tage ab Beratung" },
        { label: "Buchung", val: "Online oder telefonisch" },
      ]}
      faqs={[
        { q: "Wie viel kostet das Beratungsgespräch bei MedEsthec?", a: "Die Erstberatung kostet CHF 100.–. Wenn Sie innerhalb von 30 Tagen eine Behandlung buchen, wird dieser Betrag vollständig auf Ihre Behandlungskosten angerechnet, sodass die Beratung für Sie de facto kostenlos ist." },
        { q: "Wie lange dauert der Beratungstermin?", a: "Wir reservieren in der Regel 30 bis 45 Minuten für Sie, damit genügend Zeit bleibt, um alle Ihre Fragen in Ruhe und ohne Zeitdruck zu beantworten." },
        { q: "Kann eine Behandlung direkt im Anschluss an die Beratung durchgeführt werden?", a: "Ja, bei Behandlungen wie Mesotherapie oder kleineren Hyaluron-Arealen ist eine direkte Durchführung nach der Beratung häufig möglich. Bitte erwähnen Sie diesen Wunsch bei der Terminbuchung." },
        { q: "Wer führt die Beratung durch?", a: "Alle Beratungsgespräche werden persönlich von Dipl. Arzt Awad Abuawad (Allgemeinmedizin FMH, Spezialisierung auf ästhetische Medizin) geleitet." },
        { q: "Muss ich mich am Tag der Beratung direkt entscheiden?", a: "Nein, keineswegs. Wir legen grossen Wert auf Bedenkzeit. Sie erhalten Ihren Behandlungsplan und können in aller Ruhe zu Hause entscheiden." },
      ]}
    />
  );
}
