import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Welche Methode eignet sich für meine Falten?",
    a: "Das hängt von der Art der Falte ab: Statische Falten und Volumenverluste (Nasolabialfalten, Marionettenfalten) resultieren aus dem Absacken des Gewebes und werden mit Hyaluronsäure-Fillern sanft angehoben. Die passende Methode legen wir im ärztlichen Beratungsgespräch gemeinsam fest.",
  },
  {
    q: "Was kostet eine Faltenbehandlung in Zürich bei MedEsthec?",
    a: "Faltenbehandlungen mit Hyaluron starten ab CHF 450.–. Alle Preise beinhalten eine ausführliche ärztliche Beratung sowie eine kostenlose Verlaufskontrolle nach 14 Tagen.",
  },
  {
    q: "Gibt es nach der Behandlung Ausfallzeiten?",
    a: "Nach einer Behandlung mit Hyaluronsäure sind Sie in der Regel sofort wieder gesellschaftsfähig. Minimale Rötungen an den Einstichstellen klingen in der Regel innerhalb weniger Stunden ab und können bei Bedarf dezent überschminkt werden.",
  },
  {
    q: "Wie lange hält das Ergebnis einer Faltenbehandlung?",
    a: "Hyaluron-Filler halten zwischen 9 und 18 Monaten.",
  },
];

export default function FaltenbehandlungZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Faltenbehandlung Zürich" />}
        tag="Ganzheitliche Faltenbehandlung · Seefeld"
        title="Faltenbehandlung in Zürich — Sanft, Natürlich & ohne OP"
        photo={{ src: "/beratung.webp", alt: "Faltenbehandlung Zürich Seefeld" }}
        actions={<><BookingButton>Termin online buchen</BookingButton><PhoneButton>Tel. 044 244 09 90</PhoneButton></>}
      >
        <p>
          Frische, erholte Ausstrahlung und sichtbare Faltenglättung durch ärztlich abgestimmte Verfahren: Hyaluron für Volumenverluste und Biostimulatoren für tiefe Kollagenerneuerung bei MedEsthec an der Seefeldstrasse 187.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Faltenbehandlung"
              book="Termin online buchen"
              facts={[
                { label: "Standort", val: "Seefeldstrasse 187\n8008 Zürich" },
                { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Methoden", val: "Hyaluron, Biostimulatoren, Laser" },
                { label: "Ausfallzeit", val: "Keine (sofort ausgehfähig)" },
                { label: "Hyaluron ab", val: "CHF 450.–" },
              ]}
            />
          </>
        }
      >
        <h2>Moderne Faltenbehandlung: Ursachen gezielt therapieren</h2>
        <p>
          Falten sind nicht gleich Falten. Statische Falten resultieren aus dem natürlichen Abbau von Hyaluron, Kollagen und subkutanem Fettgewebe.
        </p>
        <p>
          In der Praxis MedEsthec in Zürich Seefeld wendet <strong>Dipl. Arzt Awad Abuawad</strong> für jede Faltenart das wissenschaftlich fundierte, schonendste Therapieverfahren an. Wir verzichten auf radikale chirurgische Eingriffe und setzen auf die intelligente Kombination von feuchtigkeitsspendenden Fillern und innovativer Kollagenstimulation.
        </p>

        <h2>Unsere Methoden zur Faltenglättung im Überblick</h2>
        <CardGrid items={[
          { title: "Hyaluronsäure-Filler", desc: "Gleicht Volumenverluste an Nasolabialfalten, Marionettenlinien und Wangen sofort von unten aus ab CHF 450.–." },
          { title: "Biostimulatoren & Skinbooster", desc: "Stimuliert die körpereigene Kollagenbildung nachhaltig mit Sculptra®, Juläine oder unvernetztem Hyaluron." },
          { title: "Endolifting & Laserstraffung", desc: "Subkutane Straffung von erschlafftem Gewebe an Kinn und Hals mit mikroskopischer Laserfaser ohne Skalpell." },
        ]} />

        <h2>Behandlungsablauf bei Dipl. Arzt Awad Abuawad</h2>
        <Steps items={[
          { title: "Ärztliche Faltenanalyse", desc: "Begutachtung des Gesichts zur exakten Differenzierung der Faltentypen." },
          { title: "Individueller Behandlungsplan", desc: "Festlegung der optimalen Methode, Produktauswahl und transparente Kostenaufklärung ohne versteckte Gebühren." },
          { title: "Präzise & schmerzarme Injektion", desc: "Verwendung von mikrofeinen Spezialkanülen mit lokaler Kühlung oder Betäubungscreme." },
          { title: "Kostenlose 14-Tage-Kontrolle", desc: "Überprüfung des Behandlungsergebnisses zur Sicherstellung perfekter Symmetrie und Natürlichkeit." },
        ]} />

        <h2>Häufig gestellte Fragen (FAQ) zur Faltenbehandlung</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
