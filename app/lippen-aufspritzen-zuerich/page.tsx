import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie viel kostet Lippen aufspritzen in Zürich bei MedEsthec?",
    a: "Die Kosten für eine professionelle Lippenunterspritzung mit 1,0 ml Premium-Hyaluronsäure beginnen bei MedEsthec in Zürich Seefeld ab CHF 450.–. Der Preis beinhaltet die ausführliche ärztliche Vorbesprechung, die Lokalanästhesie sowie eine kostenlose Verlaufskontrolle nach 14 Tagen.",
  },
  {
    q: "Wie wird verhindert, dass die Lippen künstlich oder übertrieben wirken?",
    a: "Praxisleiter Dipl. Arzt Awad Abuawad praktiziert das Prinzip des «Micro-Dosing» und der anatomischen Harmonie. Das bedeutet: Wir achten streng auf das natürliche Verhältnis von Ober- zu Unterlippe (Goldener Schnitt 1:1.6). Das Ergebnis ist ein sinnlicher, sanfter Schmollmund («Kissable Lips»), der vollkommen authentisch bleibt.",
  },
  {
    q: "Was muss ich in den ersten Tagen nach der Lippenunterspritzung beachten?",
    a: "In den ersten 24 Stunden sollten Sie auf heisse Getränke, scharfes Essen, Alkohol, Lippenstift und intensiven Sport verzichten. Kühlen Sie die Lippen behutsam mit einem sauberen Kühlpad. Eine leichte Schwellung ist völlig normal und klingt meist nach 24 bis 48 Stunden ab.",
  },
  {
    q: "Was passiert, wenn mir das Ergebnis nicht gefällt (Hylase)?",
    a: "Da wir ausschliesslich biologisch abbaubare Hyaluronsäure verwenden, kann das Ergebnis im Notfall oder bei Nichtgefallen mit dem Enzym Hylase (Hyaluronidase) innerhalb weniger Stunden vollständig und spurlos aufgelöst werden. Das gibt Ihnen maximale Sicherheit.",
  },
  {
    q: "Wie lange hält das Lippenvolumen an?",
    a: "Bei einer Erstbehandlung hält das Volumen in der Regel 6 bis 9 Monate. Durch regelmässige Auffrischungen verlängert sich das Ergebnis oft auf bis zu 12 Monate, da sich das körpereigene Gewebe an das Volumen anpasst.",
  },
];

export default function LippenAufspritzenZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Lippen aufspritzen Zürich" />}
        tag="Ästhetische Medizin · Zürich Seefeld"
        title="Lippen aufspritzen in Zürich — Natürlich & Harmonisch"
        photo={{ src: "/hyaluron.jpg", alt: "Lippen aufspritzen in Zürich Seefeld" }}
        actions={<><BookingButton>Termin online buchen</BookingButton><PhoneButton>Tel. 044 244 09 90</PhoneButton></>}
      >
        <p>
          Perfekt proportionierte, samtweiche Lippen mit sanftem Schwung und natürlichem Volumen. Bei MedEsthec an der Seefeldstrasse 187 führt Dipl. Arzt Awad Abuawad jede Lippenunterspritzung mit feinsten Spezialkanülen und Premium-Hyaluronsäure durch.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Lippenunterspritzung"
              book="Termin online buchen"
              facts={[
                { label: "Standort", val: "Seefeldstrasse 187\n8008 Zürich" },
                { label: "Arzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Filler", val: "Premium-Hyaluronsäure" },
                { label: "Dauer", val: "ca. 30 Minuten" },
                { label: "Haltbarkeit", val: "6 bis 9 Monate" },
                { label: "Preis ab", val: "CHF 450.– (1,0 ml)" },
              ]}
            />
          </>
        }
      >
        <h2>Die Kunst der natürlichen Lippenunterspritzung</h2>
        <p>
          Schöne Lippen stehen für Jugendlichkeit, Sinnlichkeit und Vitalität. Doch viele Frauen und Männer scheuen den Schritt zum Aufspritzen aus Angst vor übertriebenen «Schlauchbootlippen» oder unnatürlichen Wulsten. Bei MedEsthec in Zürich Seefeld verfolgen wir ein klares Gegenkonzept: <strong>French Lip & Natural Contour</strong>.
        </p>
        <p>
          Unser ärztlicher Leiter <strong>Dipl. Arzt Awad Abuawad</strong> analysiert vor jedem Einstich die individuelle Anatomie Ihrer Lippen: die Höhe des Philtrums, die Definition des Amorbogens sowie das harmonische Grössenverhältnis zwischen Ober- und Unterlippe. Wir bauen das Volumen behutsam in mikrofeinen Schichten auf, sodass die Lippen weich, elastisch und vollkommen natürlich bleiben.
        </p>

        <h2>Techniken & Behandlungsziele bei MedEsthec</h2>
        <CardGrid items={[
          { title: "Definition der Lippenkontur", desc: "Feine Akzentuierung des Lippenrandes (Vermilion Border) zur Glättung kleiner Plisseefältchen (Raucherfältchen)." },
          { title: "Subtiler Volumenaufbau", desc: "Gleichmässige Fülle des Lippenrot-Körpers für mehr Plastizität und Tiefenhydratation ohne Verhärtungen." },
          { title: "Amorbogen & Philtrum-Betonung", desc: "Harmonische Ausformung der oberen Herzform und dezente Hebung der herabgesunkenen Mundwinkel." },
          { title: "Asymmetrie-Ausgleich", desc: "Präzise Korrektur von angeborenen oder narbenbedingten Ungleichheiten zwischen linker und rechter Lippenseite." },
        ]} />

        <h2>Der Behandlungsablauf bei MedEsthec Zürich</h2>
        <Steps items={[
          { title: "Ärztliche Beratung & Fotodokumentation", desc: "Gemeinsame Bestimmung der gewünschten Form und Prüfung von Kontraindikationen." },
          { title: "Effektive Betäubung für schmerzfreies Behandeln", desc: "Einwirken einer hochwirksamen Anästhesiecreme (ca. 15 Minuten) für maximale Entspannung." },
          { title: "Mikro-Injektionstechnik", desc: "Präzises Einbringen der Premium-Hyaluronsäure mit ultrafeinen Nadeln. Dauer: ca. 15–20 Minuten." },
          { title: "Nachsorge & 14-Tage-Kontrolle", desc: "Auftragen eines regenerierenden Pflegebalsams und Einladung zur kostenlosen Nachkontrolle." },
        ]} />

        <h2>Häufig gestellte Fragen (FAQ) zum Lippen aufspritzen</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
