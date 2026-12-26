import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Was bewirkt Mesotherapie in Zürich bei MedEsthec?",
    a: "Die Mesotherapie versorgt die Haut in der Tiefe mit unvernetzter Hyaluronsäure, Vitaminen und Antioxidantien. Sie glättet Knitterfältchen, verfeinert die Poren und verleiht einen gesunden Glow ohne lange Ausfallzeit.",
  },
  {
    q: "Was kostet die Mesotherapie in Zürich?",
    a: "Eine Einzelsitzung bei MedEsthec an der Seefeldstrasse 187 kostet CHF 300.–. Eine empfohlene 3er-Kur bieten wir für CHF 800.– an.",
  },
  {
    q: "Hilft Mesotherapie auch gegen Haarausfall?",
    a: "Ja. Bei der Kopfhaut-Mesotherapie (MesoHair) werden durchblutungsfördernde Wirkstoffe und Biotin direkt an die Haarwurzeln injiziert, was die Follikel stärkt und diffusen Haarausfall verlangsamt.",
  },
  {
    q: "Wie viele Sitzungen sind für optimale Resultate nötig?",
    a: "Wir empfehlen eine Initialkur von 3 bis 4 Behandlungen im Abstand von ca. 2 bis 3 Wochen. Anschliessend genügt eine gelegentliche Auffrischung alle 4 bis 6 Monate.",
  },
  {
    q: "Wie erreiche ich die Praxis in Zürich Seefeld?",
    a: "Die Praxis liegt an der Seefeldstrasse 187 in 8008 Zürich, unweit der Haltestellen Fröhlichstrasse / Wildbach (Tram 2 und 4) sowie dem Bahnhof Tiefenbrunnen.",
  },
];

export default function MesotherapieZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Mesotherapie Zürich" />}
        tag="Hautverjüngung & Glow Zürich"
        title="Mesotherapie in Zürich"
        photo={{ src: "/mesotherapie.jpeg", alt: "Mesotherapie Behandlung Zürich — MedEsthec" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <p>
          Gezielter Frische-Kick und intensive Tiefenfeuchtigkeit für Gesicht, Hals, Dekolleté und Kopfhaut. Bei MedEsthec an der Seefeldstrasse 187 kombiniert <strong>Dipl. Arzt Awad Abuawad</strong> unvernetzte Hyaluronsäure mit hochdosierten Vitaminen und Antioxidantien für ein strahlendes, jugendliches Hautbild ohne Ausfallzeit.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Mesotherapie Fakten"
              book="Termin online buchen"
              facts={[
                { label: "Dauer", val: "30–45 Minuten" },
                { label: "Honorar", val: "CHF 300.–" },
                { label: "3er-Vorteilskur", val: "CHF 800.–" },
                { label: "Ausfallzeit", val: "Keine" },
                { label: "Wirkstoffe", val: "Hyaluron, Vitamine" },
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
        <h2>Wirkungsweise der Mesotherapie in Zürich</h2>
        <p>
          Die Haut ist unser grösstes Organ und täglich schädlichen Umwelteinflüssen, UV-Strahlung und oxidativem Stress ausgesetzt. Mit zunehmendem Alter verlangsamt sich die Zellteilung in der Dermis, während der Gehalt an körpereigener Hyaluronsäure sinkt. Herkömmliche Kosmetikcremes erreichen meist nur die oberste Hornschicht.
        </p>
        <p>
          Die medizinische Mesotherapie setzt genau an der Ursache an: Durch mikrofeine Nadelstiche werden winzige Wirkstoffdepots direkt in das <strong>Mesoderm</strong> (die mittlere Hautschicht) eingebracht. Diese Depots entfalten über Tage hinweg eine kontinuierliche Tiefenwirkung: Fibroblasten werden zur Synthese neuer elastischer Fasern angeregt, die Mikrozirkulation wird stimuliert und die Haut erhält ihre jugendliche Spannkraft und Elastizität zurück.
        </p>

        <h2>Anwendungsbereiche der Mesotherapie</h2>
        <CardGrid items={[
          { title: "Mesolift Gesicht (Glow-Effekt)", desc: "Spendet intensive Feuchtigkeit, mildert feine Trockenheitsfältchen, verfeinert die Poren und verleiht müder Haut neue Vitalität." },
          { title: "MesoHair gegen Haarausfall", desc: "Stimuliert die Nährstoffversorgung an den Haarwurzeln bei diffusem oder erblichem Haarausfall und regt das Haarwachstum an." },
          { title: "Hals & Dekolleté", desc: "Glättet sonnengeschädigte Knitterfältchen und festigt dünner werdendes Gewebe im sensiblen Dekolletébereich." },
          { title: "Handrücken", desc: "Gleicht den Feuchtigkeitsverlust der Hände aus und polstert sehnige Handrücken optisch harmonisch auf." },
        ]} />

        <h2>Der Behandlungsablauf bei MedEsthec</h2>
        <Steps items={[
          { title: "Individuelle Hautanalyse", desc: "Dipl. Arzt Awad Abuawad analysiert Ihr Hautbild und stellt den optimalen Nährstoffcocktail für Ihre Hautbedürfnisse zusammen." },
          { title: "Vorbereitung & Betäubung", desc: "Gründliche Desinfektion der Behandlungszone. Auf Wunsch tragen wir vorab eine sanfte Betäubungscreme auf." },
          { title: "Mikroinjektionen", desc: "Punktgenaue Einbringung der Wirkstoffe mit mikrofeinen Spezialkanülen in einem gleichmässigen Raster." },
          { title: "Beruhigung & Pflege", desc: "Abschliessende Kühlung und Auftragen einer feuchtigkeitsspendenden Abschlussmaske. Keine Ausfallzeit." },
        ]} />

        <DoctorCard alt="Dipl. Arzt Awad Abuawad — Mesotherapie Zürich" role="Ärztliche Betreuung">
          Als Facharzt für Allgemeinmedizin FMH mit langjähriger Spezialisierung auf ästhetische Gesichtsbehandlungen stellt Dipl. Arzt Abuawad höchste Ansprüche an Reinheit der Präparate und anatomische Präzision.
        </DoctorCard>

        <h2>Häufige Fragen zur Mesotherapie (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
