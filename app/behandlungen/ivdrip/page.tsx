import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="ivdrip"
      tag="Vitalstoff- & Vitamininfusionen"
      title="DR. FIDEM DRIPs — Vitamininfusionen in Zürich Seefeld"
      intro="Hochdosierte intravenöse Vitamin- und Nährstofftherapie für maximale Bioverfügbarkeit, Immunkraft, Zellschutz und strahlenden Glow. Dipl. Arzt Awad Abuawad revitalisiert Ihren Körper von innen an der Seefeldstrasse 187."
      photo="/ivdrip.webp"
      about={{
        lead: "Im modernen Alltag führen Dauerstress, unregelmässige Ernährung, Schlafmangel und Umweltbelastungen häufig zu chronischen Erschöpfungszuständen und einem schleichenden Mikronährstoffmangel. Bei oraler Einnahme von Nahrungsergänzungsmitteln in Kapsel- oder Tablettenform geht ein Grossteil der Vitalstoffe über den Magen-Darm-Trakt verloren (geringe Resorption).",
        text: "Die **DR. FIDEM DRIPs** bei MedEsthec in Zürich Seefeld umgehen die Magen-Darm-Passage vollständig: Hochdosierte Vitamine, Antioxidantien (wie Glutathion), Mineralien und essenzielle Aminosäuren werden über eine entspannte Infusion direkt in die Blutbahn geleitet. Mit 100 %iger Bioverfügbarkeit stehen die Vitalstoffe Ihren Zellen sofort zur Verfügung — für einen spürbaren Energieschub, gestärkte Immunabwehr und jugendliche Hautregeneration.",
      }}
      zones={{
        title: "Unsere Spezialrezepturen (DR. FIDEM DRIPs)",
        items: [
          { title: "Immune Boost & Recovery", desc: "Hochdosis-Vitamin C, Zink, Selen und B-Komplex zur Abwehrstärkung und schnellen Regeneration ab CHF 250.–.", price: "ab CHF 250.–" },
          { title: "Beauty Glow & Anti-Aging", desc: "Glutathion, Biotin, Hyaluron und Vitamin C für strahlenden Teint und Festigung von Haaren und Nägeln ab CHF 250.–.", price: "ab CHF 250.–" },
          { title: "NAD+ Longevity & Vitality", desc: "Zellverjüngung auf mitochondrialer Ebene: Steigert geistige Klarheit, DNA-Reparatur und Langlebigkeit ab CHF 450.–.", price: "CHF 450.–" },
          { title: "Detox & Liver Cleanse", desc: "Kraftvolle Antioxidantien zur Entgiftung, Unterstützung der Leberfunktion und Ausleitung von Schadstoffen ab CHF 250.–.", price: "ab CHF 250.–" },
        ],
      }}
      steps={{
        title: "Ablauf Ihrer Infusionstherapie bei MedEsthec",
        items: [
          { title: "Ärztliche Beratung & Bedarfsanalyse", desc: "Besprechung Ihres Lebensstils, Energielevels und Zusammenstellung der optimalen Infusionsformel." },
          { title: "Vorbereitung & venöser Zugang", desc: "Schmerzarmer venöser Zugang durch Dipl. Arzt Awad Abuawad in ruhiger Atmosphäre." },
          { title: "Entspannte Infusion", desc: "Während die Nährstoffe langsam in Ihren Körper tropfen (ca. 30–45 Minuten), relaxen Sie in bequemen Sesseln." },
          { title: "Sofortiger Frischekick", desc: "Keine Schonzeit nötig. Sie fühlen sich erfrischt, hydriert und voller Tatkraft." },
        ],
      }}
      dos={[
        "Vor der Infusion eine leichte, ausgewogene Mahlzeit einnehmen.",
        "Über den Tag verteilt 1,5 bis 2 Liter stilles Wasser oder ungesüssten Tee trinken.",
        "Dem Körper nach der Mikronährstoffzufuhr etwas Ruhe gönnen, um die Aufnahme zu optimieren.",
        "Regelmässige Kuranwendungen planen für nachhaltige Vitalitäts- und Leistungssteigerung.",
      ]}
      donts={[
        "Nicht mit vollkommen nüchternem Magen zur Infusion erscheinen.",
        "Am Behandlungstag auf übermässigen Alkoholkonsum und exzessives Krafttraining verzichten.",
        "Den Druckverband an der Einstichstelle nicht vorzeitig entfernen (mindestens 20–30 Minuten belassen).",
        "Keine eigenmächtige Einnahme weiterer hochdosierter Vitamine ohne Rücksprache mit dem Arzt.",
      ]}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
        { label: "Dauer", val: "ca. 30–45 Minuten" },
        { label: "Preise", val: "ab CHF 250.– (5er-Kur CHF 1'100.–)" },
        { label: "Bioverfügbarkeit", val: "100 % (intravenös)" },
        { label: "Ambiente", val: "Diskrete Ruhelounge" },
      ]}
      faqs={[
        { q: "Was kostet eine Vitamininfusion bei MedEsthec?", a: "Einzelinfusionen beginnen ab CHF 250.–. Der hochpotente NAD+ Longevity Drip liegt bei CHF 450.–. Für eine nachhaltige Stärkung bieten wir attraktive 5er-Pakete ab CHF 1'100.– an." },
        { q: "Wie lange dauert eine Infusionssitzung?", a: "Eine Infusion dauert in der Regel zwischen 30 und 45 Minuten, je nach gewählter Zusammensetzung und Flüssigkeitsmenge." },
        { q: "Wie schnell spüre ich die Wirkung?", a: "Viele Patientinnen und Patienten berichten von einem sofortigen Gefühl der Frische und Wachheit noch während oder unmittelbar nach der Infusion. Der volle Effekt auf Hautbild und Immunsystem entfaltet sich in den Folgetagen." },
        { q: "Wie oft sollte man eine Infusion durchführen?", a: "Für einen optimalen Energieschub empfiehlt sich eine Serie von 3 bis 5 Infusionen im Abstand von 1 bis 2 Wochen. Zur Erhaltung genügt eine monatliche Auffrischung." },
        { q: "Gibt es Kontraindikationen?", a: "Vor jeder Infusion prüft Dipl. Arzt Awad Abuawad eventuelle Vorerkrankungen (z.B. Niereninsuffizienz, Herzschwäche oder G6PD-Mangel bei Vitamin C), um absolute Sicherheit zu garantieren." },
      ]}
    />
  );
}
