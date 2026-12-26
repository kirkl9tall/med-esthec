import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="vaginalverjuengung"
      tag="Nicht-operative Intimästhetik"
      title="Vaginale Verjüngung & Intimästhetik in Zürich Seefeld"
      intro="Sanfte, nicht-chirurgische Intimverjüngung zur Verbesserung von Gewebespannkraft, Elastizität und Wohlbefinden an der Seefeldstrasse 187. Mit dem NEAUVIA Nrose-Protokoll (Radiofrequenz & regenerative Hyaluronsäure) bei MedEsthec."
      photo="/radiofrequenz.jpg"
      about={{
        lead: "Nach Schwangerschaft, Geburt oder hormonellen Veränderungen in den Wechseljahren (Menopause) leiden viele Frauen unter spürbaren Veränderungen im Intimbereich: nachlassende Gewebespannkraft, vaginale Trockenheit, Juckreiz, Schmerzen beim Intimverkehr (Dyspareunie) oder leichte Belastungsinkontinenz beim Husten und Sport. Aus Schamgefühl wird dieses Thema oft verschwiegen, obwohl moderne medizinische Verfahren heute schnelle, schmerzfreie und diskrete Abhilfe schaffen können.",
        text: "In unserer Zürcher Fachpraxis MedEsthec bieten wir mit dem innovativen NEAUVIA Nrose Protokoll eine sanfte, nicht-invasive Lösung. Das ganzheitliche Konzept kombiniert kontrollierte bipolare Radiofrequenz (SECTUM) zur Straffung und Kollagenregeneration des Bindegewebes mit spezieller, biokompatibler Hyaluronsäure zur Wiederherstellung von Feuchtigkeit und Gewebevolumen. Die Behandlung erfolgt vollkommen schmerzfrei und ambulant durch zertifiziertes medizinisches Fachpersonal in vertrauensvoller Atmosphäre. Die gezielte Tiefenwärme stimuliert die Mikrozirkulation und induziert eine sofortige Kontraktion der Kollagenfasern, während die regenerative Hyaluronsäure langanhaltend Wasser im Bindegewebe bindet und so die Elastizität, Schleimhautgesundheit und natürliche Empfindsamkeit nachhaltig revitalisiert.",
      }}
      zones={{
        title: "Indikationen für die nicht-operative Intimästhetik",
        items: [
          { title: "Gewebeerschlaffung nach Geburt", desc: "Biologische Straffung und Regeneration überdehnter Bindegewebsstrukturen ab CHF 800.–.", price: "CHF 800.–" },
          { title: "Vaginale Trockenheit & Atrophie", desc: "Tiefenwirksame Feuchtigkeitsbindung und Regeneration der Schleimhaut ab CHF 800.–.", price: "CHF 800.–" },
          { title: "Milde Belastungsinkontinenz", desc: "Kräftigung des vorderen Scheidengewebes und der Harnröhrenunterstützung ab CHF 800.–.", price: "CHF 800.–" },
          { title: "3er-Paket Vorteilskur (Nrose)", desc: "Umfassender 3-Sitzungen-Zyklus für nachhaltige Regeneration zum Sparpreis.", price: "CHF 2'100.– (3x)" },
        ],
      }}
      steps={{
        title: "Ablauf der Nrose-Behandlung bei MedEsthec",
        items: [
          { title: "Diskrete ärztliche Beratung", desc: "Vertrauliches Gespräch über Ihre Beschwerden, Wünsche und anatomische Voraussetzungen." },
          { title: "Radiofrequenztherapie SECTUM", desc: "Sanfte Tiefenerwärmung des Gewebes zur Anregung der Kollagensynthese (schmerzfrei)." },
          { title: "Regenerative Hyaluron-Applikation", desc: "Schonendes Einbringen von biokompatibler Hyaluronsäure zur langanhaltenden Hydratation." },
          { title: "Sofortige Rückkehr in den Alltag", desc: "Keine Schonzeit; Sie können Ihren Tagesablauf unmittelbar fortsetzen." },
        ],
      }}
      dos={[
        "Bequeme, lockere und atmungsaktive Baumwollunterwäsche tragen.",
        "Zur Schleimhautpflege die empfohlenen feuchtigkeitsspendenden medizinischen Gele anwenden.",
        "Nach der Sitzung viel stilles Wasser trinken zur optimalen Gewebehydratation.",
        "Empfohlene Folgebehandlungen im Abstand von 3 bis 4 Wochen wahrnehmen.",
      ]}
      donts={[
        "3 bis 5 Tage nach der Behandlung auf Geschlechtsverkehr verzichten.",
        "5 bis 7 Tage keine Vollbäder, Whirlpools, Saunagänge oder Schwimmbäder nutzen.",
        "Keine parfümierten Intimwaschlotionen oder aggressiven Seifen verwenden.",
        "In den ersten 48 Stunden auf intensiven Radsport oder schwere Belastungen des Beckenbodens verzichten.",
      ]}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Technologie", val: "NEAUVIA Nrose & Radiofrequenz SECTUM" },
        { label: "Dauer", val: "ca. 45 Minuten" },
        { label: "Einzelsitzung", val: "CHF 800.–" },
        { label: "3er-Paket", val: "CHF 2'100.–" },
        { label: "Schmerzen", val: "Keine (nicht-operativ)" },
      ]}
      faqs={[
        { q: "Was kostet eine vaginale Verjüngung bei MedEsthec Zürich?", a: "Eine Einzelsitzung mit dem NEAUVIA Nrose-Protokoll kostet CHF 800.–. Eine vollständige 3er-Kur bieten wir für CHF 2'100.– an." },
        { q: "Ist die Behandlung schmerzhaft?", a: "Nein, das Nrose-Verfahren ist nicht-chirurgisch und vollkommen schmerzfrei. Es sind weder Schnitte noch Narkosen erforderlich." },
        { q: "Gibt es Ausfallzeiten oder Einschränkungen?", a: "Sie können sofort wieder arbeiten und leichten Aktivitäten nachgehen. Lediglich auf Geschlechtsverkehr, Saunabesuche und Baden sollte für 3 bis 5 Tage verzichtet werden." },
        { q: "Wie viele Behandlungen sind nötig?", a: "In der Regel empfehlen wir 2 bis 3 Sitzungen im Abstand von jeweils 3 bis 4 Wochen für ein langanhaltendes, spürbares Ergebnis." },
        { q: "Hilft die Behandlung bei beginnender Blasenschwäche?", a: "Ja, durch die thermische Gewebestraffung der Radiofrequenz und die Volumengebung der Hyaluronsäure wird der Beckenboden und das Gewebe um die Harnröhre spürbar gestützt, was leichte Belastungsinkontinenz deutlich mildert." },
      ]}
    />
  );
}
