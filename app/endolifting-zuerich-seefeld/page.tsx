import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Was ist Endolifting und wie funktioniert das Verfahren?",
    a: "Endolifting (auch bekannt als Endolift) ist eine innovative, minimal-invasive Laserbehandlung zur Hautstraffung und Konturierung. Dabei wird eine haarfeine, sterile Laser-Mikroglasfaser (200 bis 300 µm dünn) direkt unter die Haut in das subkutane Bindegewebe eingeführt. Die Laserenergie schmilzt gezielt kleinste Fettpolster ein (z.B. am Doppelkinn) und stimuliert durch Tiefenwärme die sofortige Retraktion des Bindegewebes sowie die monatelange Neubildung von Kollagen.",
  },
  {
    q: "Welche Areale können mit Endolifting im Seefeld behandelt werden?",
    a: "Hauptindikationen sind das Doppelkinn, eine erschlaffte Halspartie («Truthahnhals»), eine unscharfe Jawline sowie hängende Wangenbäckchen (Sagging). Das Verfahren kann auch an anderen Körperzonen mit beginnender Gewebeerschlaffung angewendet werden.",
  },
  {
    q: "Was kostet Endolifting in Zürich Seefeld bei MedEsthec?",
    a: "Die Kosten für Endolifting beginnen ab CHF 1'400.– für ein isoliertes Areal wie das Doppelkinn. Kombinationsbehandlungen (Doppelkinn + Jawline + Hals) liegen je nach Befund zwischen CHF 1'800.– und CHF 2'400.–. Die Voruntersuchung, lokale Betäubung und alle Kontrolltermine sind im Preis inbegriffen.",
  },
  {
    q: "Hinterlässt Endolifting Narben und wie lange ist die Ausfallzeit?",
    a: "Endolifting hinterlässt keinerlei Narben und erfordert keine Schnitte. Die Mikro-Glasfaser wird durch winzige Einstiche eingebracht, die nach wenigen Tagen unsichtbar verheilen. Die Ausfallzeit ist minimal: Die meisten Patientinnen und Patienten sind nach 1 bis 3 Tagen wieder voll gesellschaftsfähig. Leichte Schwellungen und ein dezentes Spannungsgefühl klingen rasch ab.",
  },
  {
    q: "Wann sind die Ergebnisse von Endolifting sichtbar?",
    a: "Ein erster Straffungseffekt ist bereits unmittelbar nach dem Eingriff spürbar. Das volle Endergebnis entfaltet sich schrittweise über einen Zeitraum von 3 bis 6 Monaten, da die biologische Kollagenneogenese und Elastinneubildung nachhaltig aktiviert werden. Das Resultat hält in der Regel 2 bis 3 Jahre an.",
  },
];

export default function EndoliftingSeefeldPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Endolifting Zürich Seefeld" />}
        tag="Signatur-Verfahren · Seefeld Kreis 8"
        title="Endolifting in Zürich Seefeld — Laser Hautstraffung ohne OP"
        photo={{ src: "/endolifting.webp", alt: "Endolifting Laserstraffung Zürich Seefeld bei MedEsthec" }}
        actions={<><BookingButton>Beratungstermin vereinbaren</BookingButton><PhoneButton>☎ 044 244 09 90</PhoneButton></>}
      >
        <p>
          Gezielte Gewebestraffung und Fettauflösung an Doppelkinn, Hals und Jawline ohne Skalpell: In unserer Praxis an der Seefeldstrasse 187 führt Dipl. Arzt Awad Abuawad das innovative Endolifting mit haarfeinen Diodenlaser-Mikrofasern durch. Maximaler Straffungseffekt bei minimaler Ausfallzeit.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Behandlungsüberblick"
              book="Beratung im Seefeld buchen"
              facts={[
                { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
                { label: "Facharzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Preise Doppelkinn", val: "ab CHF 1'400.–" },
                { label: "Preise Jawline & Hals", val: "ab CHF 1'800.–" },
                { label: "Behandlungsdauer", val: "45 – 60 Minuten" },
                { label: "Narkose", val: "Lokalanästhesie (keine Vollnarkose)" },
                { label: "Ausfallzeit", val: "ca. 1 – 3 Tage" },
                { label: "Haltbarkeit", val: "2 bis 3 Jahre" },
              ]}
            />
            <SideBox title="📍 Anfahrt & Erreichbarkeit Seefeld">
              <p>
                <strong>ÖV-Verbindungen:</strong><br />
                • Tram 2 und 4 (Haltestellen <em>Wildbach</em> oder <em>Fröhlichstrasse</em>, ca. 150m Gehweg)<br />
                • S-Bahn Linien S6, S16 (Bahnhof <em>Zürich Tiefenbrunnen</em>, 5 Min. Gehweg)
              </p>
              <p>
                <strong>Mit dem Auto:</strong><br />
                Diskrete Anfahrt über die Seefeldstrasse mit Parkmöglichkeiten im Quartier (Kreis 8).
              </p>
            </SideBox>
          </>
        }
      >
        <h2>Minimal-invasive Laserstraffung: Die moderne Alternative zum Skalpell</h2>
        <p>
          Mit fortschreitendem Alter erschlafft das subkutane Bindegewebe (SMAS) insbesondere an der Kinn-Kiefer-Linie und am Hals. Viele Patientinnen und Patienten wünschen sich eine klare Konturierung und Beseitigung eines störenden Doppelkinns, scheuen jedoch die Risiken, Narben und Ausfallzeiten eines operativen chirurgischen Facelifts oder Halsliftings.
        </p>
        <p>
          <strong>Endolifting bei MedEsthec im Zürcher Seefeld (Seefeldstrasse 187, 8008 Zürich)</strong> schliesst die Lücke zwischen sanften Injektionen und der klassischen Schönheitschirurgie. Über eine extrem dünne, sterile Glasfaser (200 bis 300 Mikrometer, kaum dicker als ein menschliches Haar) wird gezielte Laserenergie direkt in das Unterhautgewebe geleitet. Die Wellenlänge besitzt eine spezifische Affinität zu Wasser und Fett: Überflüssige Fettzellen werden selektiv eingeschmolzen, während gleichzeitig eine thermische Straffung (Skin Retraction) der Bindegewebssepten und eine intensive Neubildung körpereigenen Kollagens einsetzen.
        </p>

        <h2>Behandlungszonen für Endolifting in unserer Seefeld-Praxis</h2>
        <p>
          Das Verfahren zeichnet sich durch seine punktgenaue Anwendbarkeit in sensiblen Gesichtszonen aus:
        </p>

        <CardGrid items={[
          { title: "Doppelkinn (Submentalbereich)", desc: "Einschmelzung lokaler Fettdepots unter dem Kinn bei gleichzeitiger Straffung der darüberliegenden Haut. Verhindert das gefürchtete «Durchhängen» nach reiner Fettentfernung. Ab CHF 1'400.–." },
          { title: "Jawline & Konturierung", desc: "Rückgewinnung einer messerscharfen, jugendlich definierten Unterkieferkante. Hängende Bäckchen werden sanft gestrafft und die Gesichtssilhouette deutlich verjüngt." },
          { title: "Halsstraffung (Neck Tightening)", desc: "Glättung von feiner Knitterhaut, Längsfalten und beginnender Hauterschlaffung am Hals. Regeneriert die elastischen Fasern des Bindegewebes nachhaltig." },
          { title: "Untere Gesichtshälfte", desc: "Harmonische Ganzheitsbehandlung von Marionettenfalten, Wangenerschlaffung und Kinnbereich in einer einzigen ambulanten Sitzung." },
        ]} />

        <DoctorCard alt="Dipl. Arzt Awad Abuawad Endolifting Spezialist Zürich" role="Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin">
          «Endolifting ist eines der wirkungsvollsten Verfahren der modernen ästhetischen Medizin: Wir erzielen bemerkenswerte Straffungsergebnisse ohne einen einzigen Hautschnitt, ohne Skalpell und unter reiner Lokalanästhesie.»
        </DoctorCard>

        <h2>Behandlungsablauf bei MedEsthec Seefeld</h2>
        <Steps items={[
          { title: "Vorbereitung & Lokalanästhesie", desc: "Eingehende Untersuchung der Gewebestruktur und Markierung der Vektoren. Das Behandlungsareal wird mit einer sanften Tumeszenz-Lokalanästhesie vollkommen schmerzfrei betäubt." },
          { title: "Mikro-Laserfaser Einführung", desc: "Über minimale mikrofeine Einstichstellen wird die flexible Glasfaser fächerförmig im Unterhautgewebe geführt. Sie spüren lediglich eine leichte, angenehme Tiefenwärme." },
          { title: "Simultane Lipolyse & Kollagen-Shrinking", desc: "Der Laser verflüssigt selektiv störende Fettzellen und stimuliert die elastischen Bindegewebsstränge. Die Haut zieht sich unmittelbar zusammen." },
          { title: "Nachsorge & Langzeiteffekt", desc: "Kein Verband notwendig, lediglich sanfte Kühlung. Nach 1 bis 3 Tagen können Sie Ihren Alltag wieder aufnehmen. Der Straffungsprozess intensiviert sich über 3 bis 6 Monate." },
        ]} />

        <h2>Häufige Fragen zu Endolifting in Zürich Seefeld (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />

        <p className={s.disclaimer}>
          Ärztlicher Hinweis: Jede Behandlung erfolgt gemäss Schweizer Heilmittelgesetzgebung erst nach eingehender persönlicher Aufklärung, Anamnese und Indikationsstellung durch den behandelnden Arzt Dipl. Arzt Awad Abuawad.
        </p>
      </PageBody>
    </GermanPage>
  );
}
