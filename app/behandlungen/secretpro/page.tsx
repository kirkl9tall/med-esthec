import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="secretpro"
      tag="CO2-Laser & RF-Microneedling"
      title="SecretPro — RF-Microneedling & CO2-Laser in Zürich"
      intro="Die ultimative Synergie für Hauterneuerung, Narbentherapie und Straffung: Cutera SecretPro vereint fraktionierten CO2-Laser und Radiofrequenz-Microneedling an der Seefeldstrasse 187. Dipl. Arzt Awad Abuawad für ein makelloses Hautbild."
      photo="/secretpro.webp"
      about={{
        lead: "Grosse Poren, Aknenarben, Pigmentflecken, Knitterfältchen und nachlassende Gewebespannkraft gehören zu den häufigsten ästhetischen Sorgen. Während herkömmliche Laser oft nur die Oberfläche erneuern und isoliertes Microneedling tiefere Schichten nicht ausreichend stimuliert, setzt das **SecretPro-System von Cutera** neue Massstäbe in der apparativen Ästhetik.",
        text: "SecretPro kombiniert zwei weltweit führende Technologien in einer einzigen Behandlungssitzung: **Fraktionierter CO2-Laser** trägt mikroskopisch feine Hautsäulen an der Oberfläche ab und stimuliert die epidermale Erneuerung. Gleichzeitig dringen vergoldete Mikronadeln in die tiefere Dermis ein und geben dort präzise **Radiofrequenzenergie** ab. In unserer Zürcher Praxis MedEsthec passt Dipl. Arzt Awad Abuawad die Behandlungstiefe und Energie exakt an Ihren Hauttyp an — für maximale Hautstraffung, Porenverfeinerung und Narbenreduktion.",
      }}
      zones={{
        title: "Die 3 SecretPro Behandlungsprotokolle",
        items: [
          { title: "SecretPro Refine (Reines RF-Microneedling)", desc: "Ideal zur Porenverfeinerung, Hautstraffung und Minderung leichter Aknenarben bei minimaler Ausfallzeit ab CHF 450.–.", price: "ab CHF 450.–" },
          { title: "SecretPro Ultra (Fraktionierter CO2-Laser)", desc: "Gezielte Hauterneuerung, Beseitigung von Pigmentunregelmässigkeiten und feinen Knitterfalten ab CHF 800.–.", price: "CHF 800.–" },
          { title: "SecretPro Revive (Kombination CO2 + RF)", desc: "Das Rundum-Erneuerungspaket: Tiefenstraffung und Oberflächenpeeling in einer Sitzung ab CHF 1'100.–.", price: "CHF 1'100.–" },
          { title: "Aknenarben-Spezialbehandlung", desc: "Gezielte Glättung von atrophischen Narben und Unebenheiten im Wangenbereich.", price: "nach Befund" },
        ],
      }}
      steps={{
        title: "Ablauf der SecretPro-Behandlung bei MedEsthec",
        items: [
          { title: "Hautdiagnostik & Protokollwahl", desc: "Bestimmung des optimalen Behandlungspfads (Refine, Ultra oder Revive)." },
          { title: "Lokale Betäubung", desc: "Gründliche Betäubung mit medizinischer Anästhesiecreme (ca. 30 Minuten Einwirkzeit)." },
          { title: "Laser- & RF-Applikation", desc: "Präzises Abfahren der Behandlungszonen mit sterilen Einweg-Nadelaufsätzen und Laser." },
          { title: "Regenerationsmaske & Nachsorge", desc: "Auftragen einer beruhigenden Spezialmaske und detaillierte Pflegeberatung." },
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
        { label: "Gerät", val: "Cutera SecretPro (FDA-zertifiziert)" },
        { label: "Dauer", val: "ca. 60–90 Minuten" },
        { label: "Preise", val: "ab CHF 450.– bis CHF 1'100.–" },
        { label: "Ausfallzeit", val: "1 bis 5 Tage (protokollabhängig)" },
      ]}
      faqs={[
        { q: "Was kostet eine SecretPro-Behandlung bei MedEsthec Zürich?", a: "SecretPro Refine (RF-Microneedling) beginnt ab CHF 450.–. SecretPro Ultra (CO2-Laser) kostet CHF 800.– und die Maximalkombination SecretPro Revive CHF 1'100.– pro Sitzung." },
        { q: "Wie viele Tage Ausfallzeit muss ich einplanen?", a: "Bei Refine (RF-Microneedling) beträgt die Ausfallzeit nur ca. 24 bis 48 Stunden (leichte Rötung). Bei Ultra oder Revive (mit CO2-Laser) schuppt sich die Haut für ca. 4 bis 6 Tage ab; ab Tag 3 kann Make-up getragen werden." },
        { q: "Ist die Behandlung schmerzhaft?", a: "Durch die Vorbehandlung mit einer hochkonzentrierten medizinischen Betäubungscreme ist die Behandlung gut erträglich. Sie spüren leichte Hitze- und Druckimpulse." },
        { q: "Wie viele Sitzungen sind für Narben oder Hautstraffung nötig?", a: "Für optimale Ergebnisse empfehlen wir 2 bis 3 Behandlungen im Abstand von ca. 4 bis 6 Wochen." },
        { q: "Wann sind die Ergebnisse sichtbar?", a: "Eine Verfeinerung des Hautbildes ist nach ca. 1 bis 2 Wochen sichtbar. Der eigentliche Straffungs- und Narbenglättungseffekt baut sich über 3 bis 6 Monate auf." },
      ]}
    />
  );
}
