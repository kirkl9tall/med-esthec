import TreatmentPage from "@/components/page/TreatmentPage";

export default function Page() {
  return (
    <TreatmentPage
      slug="hyperhidrosis"
      tag="Hilfe bei übermässigem Schwitzen"
      title="Hyperhidrose: Ärztliche Beratung in Zürich Seefeld"
      intro="Leiden Sie unter übermässigem Schwitzen? Dipl. Arzt Awad Abuawad berät Sie persönlich und diskret an der Seefeldstrasse 187 in Zürich."
      photo="/beratung.webp"
      about={{
        title: "Was ist Hyperhidrose?",
        lead: "Übermässiges Schwitzen (primäre Hyperhidrose) stellt für Betroffene eine enorme psychische und soziale Belastung im Alltag dar. Unangenehme Schweissflecken auf Hemden oder Blusen, nassgeschwitzte Hände bei Begrüssungen oder ständige Angst vor Schweissgeruch schränken die Lebensqualität im Beruf und Privatleben massiv ein. Herkömmliche Deodorants reichen in schweren Fällen oft nicht aus.",
        text: "In der Praxis MedEsthec in Zürich Seefeld nehmen wir uns Zeit für Ihr Anliegen. In einem vertraulichen Beratungsgespräch untersucht Sie Dipl. Arzt Awad Abuawad und bespricht mit Ihnen das weitere Vorgehen.",
      }}
      zones={{
        title: "Formen der Hyperhidrose",
        text: "Übermässiges Schwitzen kann an verschiedenen Körperstellen auftreten:",
        items: [
          { title: "Axilläre Hyperhidrose (Achseln)", desc: "Übermässiges Schwitzen unter den Armen mit unangenehmen Schweissflecken auf Hemden oder Blusen." },
          { title: "Palmare Hyperhidrose (Hände)", desc: "Ständig feuchte Hände, zum Beispiel bei geschäftlichen Meetings und beim Händeschütteln." },
          { title: "Plantare Hyperhidrose (Füsse)", desc: "Übermässiger Fussschweiss, der mit Reizungen verbunden sein kann." },
        ],
      }}
      steps={{
        title: "Ablauf der Beratung bei MedEsthec Zürich",
        text: "Transparenz und Diskretion stehen bei MedEsthec im Mittelpunkt. Ihre Beratung ist klar strukturiert:",
        items: [
          { title: "Persönliches Gespräch", desc: "Sie schildern Ihre Beschwerden und wie sie Ihren Alltag beeinträchtigen." },
          { title: "Ärztliche Untersuchung", desc: "Der Arzt erfasst Ihre medizinische Vorgeschichte und untersucht die betroffenen Stellen." },
          { title: "Individuelle Empfehlung", desc: "Der Arzt bespricht mit Ihnen das weitere Vorgehen und beantwortet Ihre Fragen." },
        ],
      }}
      facts={[
        { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
        { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
        { label: "Beratungsdauer", val: "ca. 30–45 Minuten" },
        { label: "Kosten Beratung", val: "CHF 100.–" },
        { label: "Buchung", val: "Online oder telefonisch" },
      ]}
      factsTitle="Beratung auf einen Blick"
      factsNote="Diskrete, persönliche Beratung"
      faqs={[
        { q: "Was ist Hyperhidrose?", a: "Als Hyperhidrose bezeichnet man übermässiges Schwitzen. Es kann zum Beispiel an den Achseln, Händen oder Füssen auftreten." },
        { q: "Wann ist eine ärztliche Beratung sinnvoll?", a: "Eine Beratung ist sinnvoll, wenn das Schwitzen Sie im Beruf oder im Privatleben belastet oder herkömmliche Deodorants nicht ausreichen." },
        { q: "Wie viel kostet das Beratungsgespräch?", a: "Die Erstberatung kostet CHF 100.–." },
        { q: "Wie vereinbare ich einen Beratungstermin?", a: "Sie können Ihren Termin online buchen oder telefonisch unter 044 244 09 90 vereinbaren." },
      ]}
    />
  );
}
