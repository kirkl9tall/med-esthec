import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie wirkt die PRP-Behandlung bei Haarausfall und zur Hautverjüngung?",
    a: "Durch das Zentrifugieren Ihres Blutes gewinnen wir hochkonzentriertes Plasma, das reich an Wachstumsfaktoren ist. An der Kopfhaut regt dies die Durchblutung und Zellteilung der Haarfollikel an; im Gesicht stimuliert es die Kollagenneubildung für straffe, frische Haut.",
  },
  {
    q: "Was kostet PRP in Zürich bei MedEsthec?",
    a: "Eine Einzelsitzung für Haare oder Gesicht (Vampir-Lifting) kostet CHF 350.–. Die empfohlene 3er-Aufbaukur bieten wir für CHF 900.– an.",
  },
  {
    q: "Gibt es bei PRP Allergierisiken?",
    a: "Nein. Da ausschliesslich körpereigenes Blutplasma ohne körperfremde Zusätze verwendet wird, sind Unverträglichkeiten oder allergische Reaktionen ausgeschlossen.",
  },
  {
    q: "Wann sind die ersten Ergebnisse sichtbar?",
    a: "Beim Vampir-Lifting tritt der Frischeeffekt nach 2 bis 3 Wochen ein. Bei Haarausfall stoppt der übermässige Verlust meist nach der 2. Sitzung; sichtbarer Neuwuchs zeigt sich typischerweise nach 3 bis 6 Monaten.",
  },
  {
    q: "Wie vereinbare ich einen Termin in Zürich Seefeld?",
    a: "Sie können Ihren Termin bequem online über unser Buchungssystem buchen oder telefonisch unter 044 244 09 90 anfragen.",
  },
];

export default function PRPZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="PRP Zürich" />}
        tag="Biologische Eigenbluttherapie Zürich"
        title="PRP Behandlung in Zürich"
        photo={{ src: "/prp-before-after.webp", alt: "PRP Behandlung Zürich — MedEsthec" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <p>
          100 % natürliche Geweberegeneration und Zellstimulation mit konzentriertem körpereigenem Blutplasma (Platelet-Rich Plasma). In unserer Praxis an der Seefeldstrasse 187 wendet <strong>Dipl. Arzt Awad Abuawad</strong> die PRP-Therapie erfolgreich gegen Haarausfall und als revitalisierendes Vampir-Lifting für das Gesicht an.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="PRP Fakten"
              book="Termin online buchen"
              facts={[
                { label: "Dauer", val: "45–60 Minuten" },
                { label: "Preis Einzelsitzung", val: "CHF 350.–" },
                { label: "3er-Vorteilskur", val: "CHF 900.–" },
                { label: "Wirkstoff", val: "100% körpereigenes Plasma" },
                { label: "Ausfallzeit", val: "Keine" },
              ]}
            />
            <SideBox title="Standort Seefeld">
              <p>
                <strong>MedEsthec Zürich</strong><br />
                Seefeldstrasse 187<br />
                8008 Zürich (Kreis 8)<br /><br />
                📞 044 244 09 90<br />
                🚋 Tram 2, 4 (Fröhlichstrasse / Wildbach)<br />
                🚆 Bahnhof Tiefenbrunnen
              </p>
            </SideBox>
          </>
        }
      >
        <h2>Wie wirkt Platelet-Rich Plasma (PRP)?</h2>
        <p>
          Die PRP-Behandlung basiert auf der hochkonzentrierten Kraft Ihrer eigenen Blutplättchen (Thrombozyten). In diesen Plättchen befinden sich lebenswichtige Wachstumsfaktoren wie PDGF, TGF-β und VEGF, die der Körper bei Verletzungen zur Gewebeneubildung und Kollagenbildung ausschüttet.
        </p>
        <p>
          Durch eine kurze Zentrifugation einer kleinen Blutprobe trennen wir die roten Blutkörperchen vom plättchenreichen Plasma. Dieses aktivierte Plasma wird punktgenau in die Zielregion injiziert: An der Kopfhaut stoppt es den Zelltod der Haarfollikel und stimuliert das Haarwachstum; in der Gesichtshaut aktiviert es die Bindegewebszellen für einen jugendlichen, straffen Teint.
        </p>

        <h2>Anwendungsgebiete bei MedEsthec</h2>
        <CardGrid items={[
          { title: "Haarausfall (Kopfhaut)", desc: "Verlangsamt erblich bedingten und diffusen Haarausfall, stärkt die Haarwurzeln und verdichtet dünner werdendes Haar." },
          { title: "Vampir-Lifting (Gesicht)", desc: "Glättet Knitterfältchen, verbessert die Hautelastizität und mildert dunkle Augenringe nachhaltig." },
          { title: "Hals & Dekolleté", desc: "Regeneriert sonnengeschädigte und knittrige Hautstrukturen am Hals ohne körperfremde Füllstoffe." },
          { title: "Aknenarben & Textur", desc: "Fördert die Bildung von gesundem Ersatzgewebe und verfeinert unruhige, vernarbte Hautareale." },
        ]} />

        <h2>Ablauf der PRP-Sitzung in Zürich</h2>
        <Steps items={[
          { title: "Blutentnahme", desc: "Schmerzfreie Entnahme von rund 10 ml Blut aus der Armvene mit speziellem PRP-Röhrchen." },
          { title: "Zentrifugation", desc: "Exakt gesteuerte Zentrifugation zur Isolierung des thrombozytenreichen Plasmas (ca. 10 Minuten)." },
          { title: "Mikroinjektion", desc: "Präzise Injektion mit feinsten Mesonadeln in Kopfhaut oder Dermis unter leichter Betäubung." },
          { title: "Regeneration", desc: "Sofort gesellschaftsfähig. Keine Ausfallzeit, leichte Rötungen klingen nach wenigen Stunden ab." },
        ]} />

        <DoctorCard alt="Dipl. Arzt Awad Abuawad — PRP Spezialist Zürich" role="Ärztliche Leitung">
          Als erfahrener Mediziner FMH legt Dipl. Arzt Abuawad grössten Wert auf sterile Laborstandards und eine individuelle Dosierung für optimale biologische Ergebnisse.
        </DoctorCard>

        <h2>Häufige Fragen zur PRP Behandlung (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
