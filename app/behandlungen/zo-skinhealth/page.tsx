import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="zo-skinhealth"
      tag="Medizinische Dermakosmetik"
      title="ZO® Skin Health in Zürich Seefeld"
      intro="Wissenschaftlich fundierte Hautgesundheit nach Dr. Zein Obagi: Medizinische Pflegeprotokolle, hochdosiertes Retinol und individuelle Therapiepläne für Akne, Pigmentflecken, Rosazea und Anti-Aging an der Seefeldstrasse 187 bei MedEsthec."
      photo="/zo_skinhealth.webp"
      about={{
        lead: "Herkömmliche Kosmetikprodukte aus Drogerien oder Kaufhäusern bleiben meist auf der Oberfläche der Hornschicht und können tiefgreifende Hautprobleme wie Hyperpigmentierung, Melasma, Rosazea, vergrösserte Poren oder chronische Akne nicht nachhaltig beseitigen. **ZO® Skin Health**, entwickelt von dem weltbekannten Dermatologen Dr. Zein Obagi, definiert Hautpflege neu: Es handelt sich um ein rein medizinisches Konzept, das auf zellulärer Ebene wirkt.",
        text: "In der Praxis MedEsthec in Zürich Seefeld setzt Dipl. Arzt Awad Abuawad auf das bewährte dreistufige ZO-Protokoll: **1. Getting Skin Ready (GSR®)** zur Normalisierung der Talgproduktion und Wiederherstellung der Hautbarriere; **2. Prevent + Correct** mit hochwirksamem Retinol, Antioxidantien und Enzymen zur Zellerneuerung; und **3. Protect** mit Breitband-UV- und Blaulichtschutz. Unsere massgeschneiderten Therapiepläne verwandeln Problemhaut in ein ebenmässiges, strahlendes und widerstandsfähiges Hautbild.",
      }}
      zones={{
        title: "Individuelle ZO® Skin Health Therapiekonzepte",
        items: [
          { title: "Anti-Aging & Faltenreduktion", desc: "Hochdosierte Retinol-Protokolle zur Kollagenstimulation und Glättung von Linien ab CHF 180.–.", price: "ab CHF 180.–" },
          { title: "Pigmentkontrolle & Melasma", desc: "Aufhellung von Altersflecken, Sonnenschäden und Melasma für einen gleichmässigen Teint ab CHF 200.–.", price: "ab CHF 200.–" },
          { title: "Akne- & Talgregulations-Therapie", desc: "Porenverfeinerung, Beseitigung von Unreinheiten und Entzündungshemmung ab CHF 160.–.", price: "ab CHF 160.–" },
          { title: "Rosazea & Rötungs-Beruhigung", desc: "Stärkung der vaskulären Barriere und Minderung diffuser Rötungen im Gesicht ab CHF 180.–.", price: "ab CHF 180.–" },
        ],
      }}
      steps={{
        title: "Der Ablauf Ihres ZO® Skin Health Pflegeplans",
        items: [
          { title: "Dermatologische Hautanalyse", desc: "Erfassung von Feuchtigkeitsgehalt, Sebumproduktion, Pigmentierung und Barrierefunktion." },
          { title: "Individuelle Produktabstimmung", desc: "Auswahl der exakt passenden medizinischen ZO-Wirkstoffe (Cleanse, Exfoliate, Tone, Retinol)." },
          { title: "Heimanwendung & Betreuung", desc: "Schrittweise Eingewöhnung der Haut an hochpotente Wirkstoffe mit ärztlicher Begleitung." },
          { title: "Verlaufskontrolle nach 6–8 Wochen", desc: "Begutachtung der Hautveränderung und Anpassung der Konzentrationen für maximalen Erfolg." },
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
        { label: "Konzept", val: "Dr. Zein Obagi (USA)" },
        { label: "Wirkstoffe", val: "Retinol, Antioxidantien, AHA/BHA" },
        { label: "Beratung", val: "Kostenlos bei Produktkauf" },
        { label: "Erhältlich", val: "Exklusiv in der Praxis" },
      ]}
      faqs={[
        { q: "Was unterscheidet ZO® Skin Health von normaler Kosmetik?", a: "ZO® Skin Health enthält medizinisch wirksame Konzentrationen von Retinol, Alphahydroxysäuren und Peptiden, die tiefer in die Haut eindringen und die zelluläre Funktion reprogrammieren, anstatt die Haut nur oberflächlich zu fetten." },
        { q: "Was bedeutet 'Getting Skin Ready' (GSR)?", a: "GSR ist das Fundament gesunder Haut: Reinigung, Peeling und Talgkontrolle. Durch diese drei Schritte wird die Barrierefunktion optimiert und die Haut ideal auf die Aufnahme nachfolgender Wirkstoffe vorbereitet." },
        { q: "Reagiert die Haut bei Behandlungsbeginn mit Schuppung oder Rötung?", a: "Ja, bei therapeutischen Retinol-Protokollen ist eine vorübergehende Rötung, Trockenheit und feine Schuppung ('Antizipierte Reaktion') in den ersten 2 bis 6 Wochen normal und erwünscht: Sie zeigt an, dass alte, geschädigte Zellen abgestossen werden." },
        { q: "Wie viel kosten ZO® Skin Health Produkte bei MedEsthec?", a: "Basisprodukte beginnen ab ca. CHF 60.– bis CHF 90.–, hochwirksame Retinol-Seren und therapeutische Spezialcremes liegen zwischen CHF 140.– und CHF 240.–. Die ärztliche Beratung ist bei Produktkauf kostenfrei." },
        { q: "Können ZO® Produkte mit Laserbehandlungen kombiniert werden?", a: "Ja, absolut. Eine durch ZO vorbereitete, gesunde Haut heilt nach Laserbehandlungen (wie SecretPro oder Endolifting) deutlich schneller." },
      ]}
    />
  );
}
