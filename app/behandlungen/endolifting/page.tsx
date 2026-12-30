import Link from "next/link";
import { BookingButton, Faq, PhoneButton, Price } from "@/components/ui";
import { CardGrid, DataTable, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import RatgeberBox from "@/components/page/RatgeberBox";
import s from "@/components/page/page.module.css";

const zones = [
  {
    title: "Doppelkinn & Submentalbereich",
    desc: "Gezieltes Einschmelzen hartnäckiger Fettpolster unter dem Kinn bei gleichzeitiger Straffung des Hautmantels. Verhindert das gefürchtete Absacken der Haut nach reiner Fettreduktion.",
    price: "ab CHF 1'500.–"
  },
  {
    title: "Jawline & Unterkieferkontur",
    desc: "Schärfung der Kinn-Kiefer-Linie und Anhebung beginnender Hängebäckchen («Jowls») für ein markantes, jugendliches Profil ohne künstliche Füllstoffe.",
    price: "ab CHF 1'500.–"
  },
  {
    title: "Hals & Dekolleté (Platysma)",
    desc: "Effektive Glättung von Querfalten am Hals und Festigung erschlaffter Hautstrukturen. Ideale Alternative zum chirurgischen Halslift.",
    price: "ab CHF 1'500.–"
  },
  {
    title: "Unterlider & Tränensäcke",
    desc: "Schonende Schrumpfung von vorderen Fettpölsterchen und Glättung von feiner Knitterhaut unter den Augen ohne Skalpell.",
    price: "ab CHF 1'400.–"
  },
  {
    title: "Full Face & Neck Kombination",
    desc: "Ganzheitliche Verjüngung: Wangenbereich, Marionettenfalten, Jawline, Kinn und oberer Hals in einer einzigen Sitzung.",
    price: "CHF 2'200.–"
  },
];

const steps = [
  { title: "Analyse", desc: "Eingehende ärztliche Untersuchung der Hautelastizität und Bestimmung der optimalen Vektoren." },
  { title: "Betäubung", desc: "Schmerzfreie lokale Tumeszenzanästhesie. Vollkommen ohne Narkose und ohne stationären Aufenthalt." },
  { title: "Laserapplikation", desc: "Einführung der Mikroglasfaser. Präzise Abgabe der Laserimpulse im Subkutangewebe (ca. 45–75 Min.)." },
  { title: "Erholung", desc: "Diskreter Kompressionsverband für 24 Stunden. Schnelle Rückkehr in den normalen Gesellschaftsalltag." },
];

const prices = [
  ["Kleines Areal", "Tränensäcke ODER Wangen-Feinbereich", "CHF 1'400.–"],
  ["Doppelkinn & Submental", "Gezielte Fettauflösung + Hautstraffung Unterkinn", "CHF 1'500.–"],
  ["Kombination Kinn, Wangen & Hals", "Ganzheitliche Konturierung der unteren Gesichtshälfte", "CHF 1'900.–"],
  ["Full Face Endolifting", "Gesamtes Gesicht inkl. Jawline & oberer Halsbereich", "CHF 2'200.–"],
];

const facts = [
  { label: "Dauer", val: "60–90 Minuten" },
  { label: "Preise", val: "ab CHF 1'400.–" },
  { label: "Anästhesie", val: "Örtliche Betäubung" },
  { label: "Ausfallzeit", val: "1–3 Tage" },
  { label: "Haltbarkeit", val: "2–3+ Jahre" },
  { label: "Narben", val: "Keine" },
];

const checks = [
  "✓ Keine sichtbaren Narben",
  "✓ Örtliche Betäubung (Keine Vollnarkose)",
  "✓ Doppelkinn & Jawline ab CHF 1'400.–",
  "✓ Dauerhafte Resultate (2–3+ Jahre)",
];

const faqs = [
  {
    q: "Was ist Endolifting und wie funktioniert das Verfahren?",
    a: "Endolifting (auch als Endolift bekannt) ist eine innovative, minimal-invasive Laserbehandlung zur internen Gewebestraffung. Eine mikroskopisch dünne Laserfaser (so dünn wie ein Haar) wird schmerzfrei unter die Haut eingeführt. Die Laserenergie schmilzt selektiv überschüssiges Fettgewebe und stimuliert die körpereigene Kollagen- und Elastinbildung nachhaltig von innen.",
  },
  {
    q: "Was kostet Endolifting in Zürich bei MedEsthec?",
    a: "Die Kosten für Endolifting bei MedEsthec beginnen ab CHF 1'400.– für kleinere Zonen (z.B. Tränensäcke). Eine gezielte Doppelkinn- und Unterkieferstraffung kostet ca. CHF 1'500.–, eine Kombination aus Wangen, Kinn und Hals CHF 1'900.– und ein Full Face Endolifting CHF 2'200.–.",
  },
  {
    q: "Ist die Behandlung schmerzhaft und welche Anästhesie wird angewendet?",
    a: "Die Behandlung erfolgt vollkommen ambulant unter schonender lokaler Betäubung (Tumeszenzanästhesie). Sie verspüren lediglich ein leichtes Wärme- oder Druckgefühl, aber keine Schmerzen. Eine Vollnarkose ist nicht erforderlich.",
  },
  {
    q: "Gibt es sichtbare Narben oder Ausfallzeiten?",
    a: "Nein. Da die haardünne Laserfaser ohne Skalpellschnitte direkt durch minimale Einstichstellen eingebracht wird, entstehen keine sichtbaren Narben. Leichte Schwellungen oder Blutergüsse klingen meist innerhalb von 2 bis 5 Tagen ab. Die meisten Patienten sind nach 1 bis 2 Tagen wieder voll gesellschaftsfähig.",
  },
  {
    q: "Wann sind die Ergebnisse sichtbar und wie lange halten sie an?",
    a: "Ein erster Straffungseffekt ist oft sofort nach dem Eingriff sichtbar. Das eigentliche Endergebnis entfaltet sich über 3 bis 6 Monate, während der Körper intensiv neues Kollagen bildet. Die Ergebnisse sind langanhaltend und bleiben in der Regel 2 bis 3 Jahre oder länger stabil.",
  },
  {
    q: "Für wen ist Endolifting besonders geeignet?",
    a: "Endolifting eignet sich ideal für Patientinnen und Patienten mit beginnender bis fortgeschrittener Gewebeerschlaffung an Kinn, Hals («Truthahnhals»), Jawline, Hängebäckchen oder Tränensäcken, die eine effektive Straffung ohne chirurgisches Facelift wünschen.",
  },
];

export default function EndoliftingPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Link href="/behandlungen" className={s.back}>← Alle Behandlungen</Link>}
        tag="Minimal-invasive Laserstraffung Zürich Seefeld"
        title="Endolifting in Zürich"
        photo={{ src: "/endolifting.webp", alt: "Endolifting Zürich Laserstraffung — MedEsthec" }}
        caption={<><strong>Subdermaler Laser</strong> · MedEsthec Zürich Seefeld</>}
        actions={<><BookingButton>Termin online buchen</BookingButton><PhoneButton /></>}
      >
        <p>
          Gezielte Gewebestraffung und Fettreduktion ohne OP, ohne Skalpell und ohne Narben.
          Subdermale Lasertechnologie bei MedEsthec an der Seefeldstrasse 187 — durchgeführt von <strong>Dipl. Arzt Awad Abuawad</strong> für definierte Konturen an Kinn, Jawline und Hals.
        </p>
        <ul className={s.checks}>{checks.map((text) => <li key={text}>{text}</li>)}</ul>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard title="Endolifting Fakten" facts={facts} book="Beratungstermin buchen"
              note="Unverbindliche ärztliche Beratung an der Seefeldstrasse 187" />
            <SideBox title="Praxis MedEsthec">
              <p><strong>Seefeldstrasse 187, 8008 Zürich</strong></p>
              <p>📞 044 244 09 90<br />✉️ info@med-esthec.ch</p>
              <p>Tram 2 & 4 (Fröhlichstrasse / Wildbach)<br />S-Bahn Tiefenbrunnen</p>
            </SideBox>
            <RatgeberBox treatment="endolifting" />
          </>
        }
      >
        <h2>Was ist Endolifting und wie funktioniert die Laser-Hautstraffung?</h2>
        <p className={s.lead}>
          Endolifting (in der internationalen Fachliteratur auch als <em>Endolift</em> bekannt) repräsentiert einen der bedeutendsten technologischen Durchbrüche in der modernen ästhetischen Medizin. Während herkömmliche Straffungsverfahren entweder invasive chirurgische Skalpellschnitte (wie beim Facelift oder Halslift) erfordern oder von aussen durch die Epidermis einwirken, setzt Endolifting direkt in den tiefen Gewebeschichten an.
        </p>
        <p>
          Über eine mikroskopisch feine, flexible Lichtleitfaser (Durchmesser von lediglich 200 bis 300 Mikrometern — so dünn wie ein menschliches Haar) wird hochenergetisches Diodenlaserlicht (Wellenlänge 1470 nm) unmittelbar in das subkutane Fett- und Bindegewebe geleitet. Diese spezifische Wellenlänge besitzt eine zweifache Selektivität:
        </p>
        <ul className={s.list}>
          <li><strong>Selektive Lipolyse:</strong> Das Laserlicht schmilzt gezielt lokalisierte Fettzellmembranen ein (z. B. am Doppelkinn oder an den Wangen). Das verflüssigte Fett wird in den Folgewochen auf natürlichem Weg über das lymphatische System abgebaut.</li>
          <li><strong>Sofortige Gewebekontraktion & Kollagenneogenese:</strong> Die thermische Energie führt zu einer sofortigen Verkürzung der kollagenen Fasern (Shrinking-Effekt). Gleichzeitig werden die Fibroblasten massiv angeregt, in den folgenden 3 bis 6 Monaten neues, elastisches Kollagen Typ I aufzubauen.</li>
        </ul>

        <h2>Behandlungszonen im Detail</h2>
        <p>
          Endolifting eignet sich ideal für Problemzonen, an denen Hauterschlaffung und überflüssige Fettdepots gemeinsam auftreten:
        </p>
        <CardGrid items={zones} />

        <h2>Behandlungsablauf bei MedEsthec Zürich</h2>
        <Steps items={steps} />

        <h2>Vorteile gegenüber einem chirurgischen Facelift</h2>
        <p>
          Im Vergleich zu einem klassischen operativen Facelifting bietet das Endolifting entscheidende medizinische Vorzüge:
        </p>
        <ul className={s.list}>
          <li><strong>Keine Schnitte & keine Narben:</strong> Die Faser wird durch winzige Mikroeinstiche eingeführt, die vollkommen narbenfrei abheilen.</li>
          <li><strong>Keine Narkoserisiken:</strong> Der Eingriff erfolgt ausschliesslich unter lokaler Betäubung.</li>
          <li><strong>Minimale Ausfallzeit:</strong> Während ein chirurgisches Lifting 2 bis 4 Wochen Rekonvaleszenz erfordert, sind Sie beim Endolifting nach 1 bis 3 Tagen wieder gesellschaftsfähig.</li>
          <li><strong>Natürliche Harmonie:</strong> Das Gesicht wird nicht straff nach hinten gezogen («Windkanal-Effekt»), sondern erlangt seine jugendliche Festigkeit und Dichte von innen heraus zurück.</li>
        </ul>

        <h2>Transparente Preise für Endolifting in Zürich</h2>
        <DataTable
          head={["Behandlungsbereich", "Umfang & Details", "Kosten (CHF)"]}
          rows={prices.map(([area, details, price]) => [<strong key="area">{area}</strong>, details, <Price key="price">{price}</Price>])}
        />

        <h2>Häufig gestellte Fragen (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
