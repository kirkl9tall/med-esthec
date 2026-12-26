import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wo genau in Zürich Altstetten wird die Hyaluron-Behandlung durchgeführt?",
    a: "Die Behandlungen finden an der Badenerstrasse 621 in 8048 Zürich statt (in den Räumlichkeiten der Hausarztpraxis Altstetten). Der Standort ist hervorragend angebunden: Tramlinie 2 (Haltestelle Farbhof oder Lindenplatz) sowie Buslinie 31 halten wenige Schritte entfernt.",
  },
  {
    q: "Was kostet Lippen aufspritzen in Zürich Altstetten?",
    a: "Eine Lippenunterspritzung mit 1,0 ml hochwertigem Hyaluronsäure-Filler kostet bei MedEsthec ab CHF 450.–. Wangenaufbau beginnt ab CHF 750.– und Jawline-Konturierung ab CHF 800.–. Alle Preise verstehen sich inklusive ärztlicher Voruntersuchung und Nachkontrolle.",
  },
  {
    q: "Wer führt die Filler-Behandlung in Altstetten durch?",
    a: "Alle Injektionen werden persönlich durch Dipl. Arzt Awad Abuawad (Facharzt für Allgemeinmedizin FMH mit langjähriger Spezialisierung auf ästhetische Medizin) durchgeführt. Sie geniessen höchste Schweizer Behandlungsstandards und fundierte anatomische Sicherheit.",
  },
  {
    q: "Wie lange hält das Hyaluron-Ergebnis an?",
    a: "An den Lippen hält das Ergebnis in der Regel 6 bis 9 Monate, im Bereich der Wangen, Jawline und Nasolabialfalten zwischen 12 und 18 Monaten, da der Körper die Hyaluronsäure allmählich auf natürliche Weise abbaut.",
  },
  {
    q: "Ist die Lippenunterspritzung schmerzhaft?",
    a: "Vor Beginn der Behandlung tragen wir eine hochwirksame medizinische Anästhesiecreme auf. Zudem enthalten unsere Premium-Hyaluronsäure-Präparate bereits ein integriertes Lokalanästhetikum (Lidocain), sodass der Einstich kaum spürbar ist.",
  },
];

export default function HyaluronAltstettenPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Hyaluron Zürich Altstetten" />}
        tag="Standort Zürich Altstetten (Kreis 9)"
        title="Hyaluron & Lippen unterspritzen in Zürich Altstetten"
        photo={{ src: "/hyaluron.jpg", alt: "Hyaluron Lippenunterspritzung Zürich Altstetten" }}
        actions={<><BookingButton>Termin online buchen</BookingButton><PhoneButton>Tel. 044 244 09 90</PhoneButton></>}
      >
        <p>
          Natürliches Lippenvolumen, sanfte Konturierung und jugendlicher Wangenaufbau mit Premium-Hyaluronsäure an der Badenerstrasse 621. Ärztlich geleitet von Dipl. Arzt Awad Abuawad — harmonische Ergebnisse ohne künstliche Übertreibung.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Standort Altstetten"
              book="Termin vereinbaren"
              facts={[
                { label: "Adresse", val: "Badenerstrasse 621\n8048 Zürich" },
                { label: "Öffentlicher Verkehr", val: "Tram 2 (Farbhof)\nBus 31 (Lindenplatz)" },
                { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Dauer", val: "ca. 30–45 Minuten" },
                { label: "Ausfallzeit", val: "Keine (Lunchtime)" },
                { label: "Preise Lippen", val: "ab CHF 450.–" },
              ]}
            />
          </>
        }
      >
        <h2>Ärztliche Hyaluronsäure-Behandlungen in Zürich West</h2>
        <p>
          Hyaluronsäure ist ein natürlicher Bestandteil des menschlichen Bindegewebes, der für Elastizität, Feuchtigkeitsbindung und Spannkraft sorgt. Mit zunehmendem Alter verringert sich der Hyalurongehalt der Haut kontinuierlich: Lippen verlieren an Fülle, Mundwinkel sinken ab und die Wangenpartie verliert ihre jugendliche Definition.
        </p>
        <p>
          In unserer Praxis an der <strong>Badenerstrasse 621 in Zürich Altstetten</strong> korrigieren wir diese altersbedingten Veränderungen behutsam und typgerecht. Praxisleiter <strong>Dipl. Arzt Awad Abuawad</strong> legt höchsten Wert auf Natürlichkeit. Ziel jeder Filler-Behandlung ist es, Ihre individuellen Gesichtszüge hervorzuheben, statt sie zu verändern.
        </p>

        <h2>Behandlungsschwerpunkte mit Hyaluronsäure</h2>
        <CardGrid items={[
          { title: "Lippen aufspritzen & Kontur", desc: "Harmonischer Volumenaufbau, Betonung des Amorbogens und Ausgleich leichter Asymmetrien ab CHF 450.–." },
          { title: "Wangenaufbau & Midface Lift", desc: "Wiederherstellung jugendlicher Projektion im Mittelgesicht und optische Anhebung der Konturen ab CHF 750.–." },
          { title: "Jawline & Kinnkonturierung", desc: "Präzise Definition der Kieferlinie und Harmonisierung des Profils bei fliehendem Kinn ab CHF 800.–." },
          { title: "Nasolabial- & Marionettenfalten", desc: "Sanfte Glättung von tiefen Falten zwischen Nase und Mundwinkeln für einen erholten Gesichtsausdruck ab CHF 450.–." },
        ]} />

        <h2>Behandlungsablauf in Zürich Altstetten</h2>
        <Steps items={[
          { title: "Individuelle Beratung & Gesichtsanalyse", desc: "Analyse Ihrer Gesichtsproportionen und Besprechung Ihres Wunschvolumens in entspannter Atmosphäre." },
          { title: "Sanfte Betäubung & Vorbereitung", desc: "Auftragen einer medizinischen Betäubungscreme. Unsere Premium-Filler enthalten zudem schmerzstillendes Lidocain." },
          { title: "Präzise Mikro-Injektion", desc: "Schonendes Einbringen des Fillers mit feinsten Kanülen für gleichmässige und knotenfreie Resultate." },
          { title: "Kostenlose Nachkontrolle", desc: "Gemeinsame Begutachtung nach 14 Tagen mit Feinabstimmung, falls gewünscht." },
        ]} />

        <h2>Häufig gestellte Fragen zu Hyaluron in Altstetten</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
