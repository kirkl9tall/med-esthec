import { BookingButton, Card, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps, Tags } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie wirkt die PRP-Eigenbluttherapie gegen Haarausfall?",
    a: "Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.",
  },
  {
    q: "An welchen Standorten wird die PRP-Haarbehandlung angeboten?",
    a: "Die PRP Haarbehandlung steht Ihnen im Praxennetzwerk Jerumed an vier Standorten zur Verfügung: Zürich Altstetten, Zürich Seefeld, Dübendorf und Praxis Felsenau (Wald ZH).",
  },
  {
    q: "Was kostet die PRP Haarbehandlung in Zürich?",
    a: "Eine Einzelsitzung zur Stärkung der Haarwurzeln kostet CHF 350.–. Für ein optimales, nachhaltiges Ergebnis empfiehlt sich eine 3er-Kur für CHF 900.–.",
  },
  {
    q: "Besteht ein Allergierisiko bei Eigenblut?",
    a: "Nein. Da zu 100 % körpereigenes Blutplasma verwendet wird, gibt es keine Fremdstoffe und kein Risiko für allergische Reaktionen.",
  },
  {
    q: "Wann sind die ersten Resultate bei Haarwachstum sichtbar?",
    a: "Der Haarausfall stoppt häufig bereits nach der zweiten Behandlung. Neue, kräftigere Haare und eine Verdichtung der Haarfollikel zeigen sich typischerweise nach 3 bis 6 Monaten.",
  },
];

const locations = [
  {
    name: "Hausarztpraxis Altstetten",
    addr: "Badenerstrasse 621, 8048 Zürich",
    tel: "044 244 09 90",
    link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-altstetten",
  },
  {
    name: "Hausarztpraxis Seefeld / MedEsthec",
    addr: "Seefeldstrasse 187, 8008 Zürich",
    tel: "044 244 09 90",
    link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-seefeld",
  },
  {
    name: "Hausarztpraxis Dübendorf",
    addr: "Leepüntstrasse 5, 8600 Dübendorf",
    tel: "044 244 09 90",
    link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-duebendorf",
  },
  {
    name: "Praxis Felsenau (Wald ZH)",
    addr: "Rosenthalstrasse 7A, 8636 Wald ZH",
    tel: "055 246 15 15",
    link: "https://praxen-jerumed.ch/clinics/hausarztpraxis-wald",
  },
];

export default function PRPHaareZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="PRP Haare Zürich" />}
        tag="Jerumed Ästhetik · Haarwachstum Behandlung Zürich"
        title="PRP Haarbehandlung Zürich | Eigenbluttherapie bei Haarausfall"
        photo={{ src: "/prp-before-after.webp", alt: "PRP Haarbehandlung Zürich – Eigenbluttherapie bei Haarausfall" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <blockquote className={s.quote}>
          „Die PRP-Eigenbluttherapie ist eine Behandlungsmethode, bei der aufbereitetes, plättchenreiches Plasma in die Kopfhaut eingebracht wird. Sie kann bei bestimmten Formen des Haarausfalls unterstützend eingesetzt werden. Ob eine Behandlung sinnvoll ist, wird individuell beurteilt.“
        </blockquote>

        <p>
          Stoppen Sie Haarausfall und aktivieren Sie das natürliche Haarwachstum durch körpereigene Wachstumsfaktoren. Die <strong>PRP Haarbehandlung Altstetten, Seefeld und Dübendorf felsenau</strong> steht Ihnen im gesamten Praxisnetzwerk Jerumed zur Verfügung.
        </p>

        <Tags items={[
          "PRP Haare Zürich",
          "PRP gegen Haarausfall",
          "Eigenbluttherapie Haare",
          "Haarwachstum Behandlung Zürich",
          "Altstetten · Seefeld · Dübendorf · Felsenau",
        ]} />
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Behandlungsprofil"
              book="Termin online buchen"
              facts={[
                { label: "Indikation", val: "Haarausfall & Ausdünnung" },
                { label: "Dauer", val: "ca. 45 Minuten" },
                { label: "Einzelsitzung", val: "CHF 350.–" },
                { label: "3er-Aufbaukur", val: "CHF 900.–" },
                { label: "Material", val: "100% autologes Plasma" },
                { label: "Ausfallzeit", val: "Keine" },
              ]}
            />
            <SideBox title="Zentrale Buchung & Beratung">
              <p>
                <strong>Jerumed Ästhetik & Praxennetzwerk</strong><br />
                📞 044 244 09 90<br />
                ✉️ jerumed@hin.ch<br /><br />
                Standorte:<br />
                • Zürich Altstetten (Badenerstr. 621)<br />
                • Zürich Seefeld (Seefeldstr. 187)<br />
                • Dübendorf (Leepüntstr. 5)<br />
                • Wald ZH / Felsenau (Rosenthalstr. 7A)
              </p>
            </SideBox>
          </>
        }
      >
        <h2>Wie wirkt PRP gegen Haarausfall?</h2>
        <p>
          Die Eigenbluttherapie für Haare (Platelet-Rich Plasma) nutzt die regenerative Kraft Ihrer eigenen Thrombozyten. Diese enthalten hochkonzentrierte Wachstumsfaktoren (PDGF, VEGF, FGF), welche die Blutgefässneubildung um die Haarwurzeln stimulieren und miniaturisierte Haarfollikel reaktivieren.
        </p>
        <p>
          Durch die Mikroinjektionen in die Kopfhaut wird die anagene Wachstumsphase des Haares verlängert, der Haarausfall effektiv gebremst und dünner werdendes Haar gestärkt.
        </p>

        <h2>Ablauf der PRP Haarbehandlung</h2>
        <Steps items={[
          { title: "Venenblutentnahme", desc: "Schmerzfreie Entnahme einer kleinen Menge Blut (ca. 10–15 ml) mit sterilen Spezialröhrchen." },
          { title: "Zentrifugation & Aufbereitung", desc: "Exakt kalibrierte Zentrifugation trennt das hochkonzentrierte Thrombozytenplasma von den Erythrozyten." },
          { title: "Präzise Mikroinjektion", desc: "Das aktivierte Plasma wird mit feinsten Nadeln schmerzarm in die betroffenen Areale der Kopfhaut injiziert." },
          { title: "Regeneration & Alltag", desc: "Keine Ausfallzeit – Sie können Ihren gewohnten Tagesablauf sofort wieder aufnehmen." },
        ]} />

        <h2>Standorte im Praxennetzwerk Jerumed</h2>
        <p>
          Patientinnen und Patienten können die PRP Haarbehandlung an vier flexiblen Standorten in Anspruch nehmen:
        </p>
        <CardGrid>
          {locations.map((loc) => (
            <Card key={loc.name}>
              <h3>{loc.name}</h3>
              <p>{loc.addr}<br />📞 {loc.tel}</p>
              <a href={loc.link} target="_blank" rel="noopener noreferrer">Praxisdetails auf Praxen Jerumed ↗</a>
            </Card>
          ))}
        </CardGrid>

        <DoctorCard alt="Dipl. Arzt Awad Abuawad — Ärztliche Leitung Jerumed" role="Ärztliche Leitung Jerumed">
          Als erfahrener Mediziner stellt Dipl. Arzt Abuawad höchste Standards bei der Gewinnung und Applikation des plättchenreichen Plasmas sicher, um bestmögliche biologische Ergebnisse für Ihre Haardichte zu erzielen.
        </DoctorCard>

        <h2>Häufig gestellte Fragen (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
