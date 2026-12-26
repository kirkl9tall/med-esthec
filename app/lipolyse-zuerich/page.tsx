import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie funktioniert die Fett-weg-Spritze (Lipolyse)?",
    a: "Über feine Nadeln wird Phosphatidylcholin (aus Sojalecithin) direkt in das Fettgewebe injiziert. Der Wirkstoff bringt die Zellwände der Fettzellen zum Platzen. Das freigesetzte Fett wird über das Lymphsystem zur Leber transportiert und dort dauerhaft abgebaut.",
  },
  {
    q: "Was kostet die Lipolyse in Zürich bei MedEsthec?",
    a: "Die Kosten beginnen ab CHF 300.– pro Sitzung für kleine Zonen wie das Doppelkinn. Grössere Körperzonen (z.B. Bauch oder Flanken) liegen bei ab CHF 450.– pro Sitzung.",
  },
  {
    q: "Sind die Ergebnisse der Fett-weg-Spritze dauerhaft?",
    a: "Ja. Einmal aufgelöste Fettzellen bilden sich im Erwachsenenalter nicht mehr nach. Bei gleichbleibendem Körpergewicht ist das Behandlungsergebnis dauerhaft stabil.",
  },
  {
    q: "Wie viele Behandlungen sind nötig?",
    a: "In der Regel genügen 2 bis 4 Behandlungen im Abstand von 4 bis 6 Wochen, um das gewünschte Fettabbau-Ergebnis zu erreichen.",
  },
  {
    q: "Gibt es Ausfallzeiten nach der Injektion?",
    a: "Es gibt keine nennenswerte Ausfallzeit. Eine leichte Rötung, Schwellung oder ein muskelkaterähnliches Gefühl für 2 bis 3 Tage ist normal und Zeichen des aktiven Fettabbaus.",
  },
];

export default function LipolyseZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Lipolyse Zürich" />}
        tag="Fettreduktion ohne OP Zürich"
        title="Lipolyse in Zürich"
        photo={{ src: "/og-image.jpg", alt: "Lipolyse Fett-weg-Spritze Zürich — MedEsthec" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <p>
          Gezielter und dauerhafter Abbau lokaler Fettpölsterchen an Doppelkinn, Bauch, Hüften und Oberschenkeln mit der Injektionslipolyse (Fett-weg-Spritze). In unserer Praxis an der Seefeldstrasse 187 behandelt <strong>Dipl. Arzt Awad Abuawad</strong> hartnäckige Fettdepots schonend und ohne operativen Eingriff.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Lipolyse Fakten"
              book="Termin online buchen"
              facts={[
                { label: "Dauer", val: "20–30 Minuten" },
                { label: "Preis Doppelkinn", val: "ab CHF 300.–" },
                { label: "Preis Körperareale", val: "ab CHF 450.–" },
                { label: "Sitzungen", val: "2–4 empfohlen" },
                { label: "Haltbarkeit", val: "Dauerhaft" },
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
        <h2>Wirkungsweise der Fett-weg-Spritze</h2>
        <p>
          Hartnäckige Fettansammlungen an bestimmten Körperregionen wie dem Doppelkinn oder der unteren Bauchpartie sind oft genetisch bedingt und widersetzen sich selbst disziplinierten Diäten und Sportprogrammen. Die Injektionslipolyse bietet eine wirksame, ambulante Lösung ohne Narkose und ohne Skalpell.
        </p>
        <p>
          Als Wirkstoff dient <strong>Phosphatidylcholin (PPC)</strong> in Kombination mit <strong>Desoxycholsäure</strong>. Nach der Injektion in das Unterhautfettgewebe lösen sich die Zellwände der Adipozyten (Fettzellen) auf. Der Inhalt der Fettzellen wird über das körpereigene Lymphsystem abtransportiert und in der Leber vollständig verstoffwechselt. Die zerstörten Fettzellen können sich nicht mehr regenerieren — das Ergebnis ist dauerhaft.
        </p>

        <h2>Häufige Behandlungsareale in Zürich</h2>
        <CardGrid items={[
          { title: "Doppelkinn & Kontur", desc: "Schärft den Übergang vom Kinn zum Hals und definiert die Jawline. Die beliebteste Zone für Frauen und Männer." },
          { title: "Bauch & Taille", desc: "Gezielte Glättung von störendem Unterbauchfett und Fettwülsten für eine harmonische Silhouette." },
          { title: "Hüften & «Love Handles»", desc: "Reduktion seitlicher Fettansammlungen über dem Hosenbund für schlankere Körperproportionen." },
          { title: "Oberschenkel & Reithosen", desc: "Behandlung der Oberschenkelinnenseiten oder der äusseren Fettpolster (Reithosenphänomen)." },
        ]} />

        <h2>Ablauf der Lipolyse bei MedEsthec</h2>
        <Steps items={[
          { title: "Befundaufnahme & Markierung", desc: "Dipl. Arzt Awad Abuawad tastet das Fettareal sorgfältig ab und markiert das Injektionsraster millimetergenau." },
          { title: "Injektion des Wirkstoffs", desc: "Mit feinsten Nadeln wird der lipolytische Wirkstoff gleichmässig in das Fettgewebe appliziert (ca. 15–20 Min.)." },
          { title: "Aktive Fettauflösung", desc: "In den ersten 48 Stunden kommt es zu einer gewollten leichten Schwellung, die den aktiven Fettabbau signalisiert." },
          { title: "Dauerhaftes Ergebnis", desc: "Nach etwa 4 bis 6 Wochen ist das Fettgewebe abgebaut. Bei Bedarf folgt eine Auffrischungssitzung." },
        ]} />

        <DoctorCard alt="Dipl. Arzt Awad Abuawad — Lipolyse Zürich" role="Ärztliche Beratung">
          Als Praxisleiter und Arzt für Allgemeinmedizin FMH berät Dipl. Arzt Abuawad Sie ehrlich über Machbarkeit und zu erwartende Ergebnisse für eine harmonische Körperkontur.
        </DoctorCard>

        <h2>Häufige Fragen zur Lipolyse (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
