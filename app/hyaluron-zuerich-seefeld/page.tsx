import { BookingButton, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie viel kostet Lippen aufspritzen oder Hyaluron in Zürich Seefeld?",
    a: "Die Preise für Hyaluron-Behandlungen bei MedEsthec an der Seefeldstrasse 187 richten sich nach dem benötigten Volumen und dem Behandlungsareal. Ein dezenter Lippenaufbau beginnt ab CHF 350.–. Konturierungen von Wangen, Jawline oder Kinn liegen je nach Milliliter zwischen CHF 450.– und CHF 650.–. Sie erhalten vorab immer einen transparenten Kostenvoranschlag.",
  },
  {
    q: "Ist das Aufspritzen der Lippen oder Wangen schmerzhaft?",
    a: "Dank moderner Techniken ist die Behandlung sehr schmerzarm. Vor der Injektion tragen wir eine hochwirksame Betäubungscreme auf. Zudem enthalten die von uns verwendeten Premium-Hyaluron-Filler bereits ein Lokalanästhetikum (Lidocain), das das Gewebe während der Injektion kontinuierlich betäubt.",
  },
  {
    q: "Wie lange hält Hyaluronsäure im Gewebe an?",
    a: "Je nach Areal, Vernetzungsgrad des Gels und individueller Stoffwechselrate hält Hyaluronsäure im Lippenbereich ca. 6 bis 9 Monate, im Bereich von Jawline und Wangenknochen oft 12 bis 18 Monate. Die Substanz wird vom Körper auf natürliche Weise rückstandslos abgebaut.",
  },
  {
    q: "Was unterscheidet MedEsthec Seefeld von reinen Kosmetikstudios?",
    a: "Bei MedEsthec werden Injektionen ausschliesslich durch approbierte Ärzte (Dipl. Arzt Awad Abuawad) mit fundierter Kenntnis der Gefäss- und Nervenanatomie durchgeführt. Wir verwenden ausschliesslich CE-zertifizierte Schweizer und europäische Premium-Präparate und halten stets das Enzym Hylase zur sofortigen Filler-Auflösung für maximale Patientensicherheit bereit.",
  },
  {
    q: "Wann ist das endgültige Resultat nach der Filler-Injektion sichtbar?",
    a: "Ein sofortiger Volumeneffekt ist direkt nach der Injektion erkennbar. Durch minimale Schwellungen oder Einstichpunkte stabilisiert sich das endgültige, weiche und perfekt integrierte Endergebnis nach ca. 10 bis 14 Tagen. Hierzu bieten wir eine kostenlose Nachkontrolle im Seefeld an.",
  },
];

export default function HyaluronSeefeldPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Hyaluron Zürich Seefeld" />}
        tag="Kreis 8 · Zürich Seefeld"
        title="Hyaluron & Lippen aufspritzen in Zürich Seefeld"
        photo={{ src: "/hyaluron.jpg", alt: "Hyaluron und Lippenunterspritzung Zürich Seefeld" }}
        actions={<><BookingButton>Online Termin buchen</BookingButton><PhoneButton>☎ 044 244 09 90</PhoneButton></>}
      >
        <p>
          Harmonische Lippen, definierte Gesichtszüge und strahlende Frische: Dipl. Arzt Awad Abuawad modelliert Lippen, Jawline, Wangenknochen und Nasolabialfalten an der Seefeldstrasse 187 mit zertifizierter Premium-Hyaluronsäure. Ärztliche Präzision für ein vollkommen natürliches Aussehen.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Behandlungsüberblick"
              book="Termin im Seefeld buchen"
              facts={[
                { label: "Standort", val: "Seefeldstrasse 187, 8008 Zürich" },
                { label: "Facharzt", val: "Dipl. Arzt Awad Abuawad" },
                { label: "Preise Lippen", val: "ab CHF 350.–" },
                { label: "Preise Jawline/Wangen", val: "ab CHF 450.–" },
                { label: "Dauer", val: "30 – 45 Minuten" },
                { label: "Schmerzgrad", val: "Sehr gering (Betäubung & Lidocain)" },
                { label: "Ergebnis", val: "Sofort sichtbar, final nach 14 Tagen" },
                { label: "Haltbarkeit", val: "6 bis 18 Monate" },
              ]}
            />
            <SideBox title="📍 Anfahrt Seefeldstrasse 187">
              <p>
                <strong>Mit den öffentlichen Verkehrsmitteln:</strong><br />
                • Tram 2 & 4: Haltestelle <em>Fröhlichstrasse</em> oder <em>Wildbach</em> (direkt vor der Tür)<br />
                • S-Bahn: Bahnhof <em>Zürich Tiefenbrunnen</em> (ca. 4 Gehminuten)
              </p>
              <p>
                <strong>Mit dem Auto:</strong><br />
                Zahlreiche öffentliche Parkfelder in der blauen und weissen Zone im Seefeld-Quartier (Kreis 8).
              </p>
            </SideBox>
          </>
        }
      >
        <h2>Natürliche Lippen & Konturierung mit Premium-Hyaluronsäure im Seefeld</h2>
        <p>
          Hyaluronsäure ist ein wesentlicher körpereigener Bestandteil unseres Bindegewebes. Sie besitzt die aussergewöhnliche Eigenschaft, enorme Mengen an Feuchtigkeit zu binden und verleiht junger Haut ihre Spannkraft und Elastizität. Mit zunehmendem Alter verliert das Gesichtsgewebe jedoch kontinuierlich an subkutanem Fettvolumen und Hyalurongehalt. Die Lippen werden schmaler, die Wangenpartie sinkt leicht ab und die Kinn-Kiefer-Linie (Jawline) verliert ihre klare Kontur.
        </p>
        <p>
          In unserer Praxis <strong>MedEsthec an der Seefeldstrasse 187 in 8008 Zürich</strong> verwenden wir ausschliesslich hochreine, biokompatible Premium-Gele mit modernster Vernetzungstechnologie. Ziel jeder Injektion ist kein künstliches Aufpumpen, sondern eine massvolle Wiederherstellung verlorener Feuchtigkeit und harmonischer anatomischer Proportionen.
        </p>

        <h2>Unsere Behandlungsschwerpunkte im Zürcher Seefeld</h2>
        <p>
          Ob subtile Lippenvergrösserung oder ganzheitliches Mittelgesichts-Contouring – wir passen Konsistenz, Hebekraft und Injektionstechnik des Hyaluron-Gels exakt an Ihre Wünsche an:
        </p>

        <CardGrid items={[
          { title: "Lippen aufspritzen & Kontur", desc: "Definition des Amorbogens, dezenter Volumenaufbau und intensive Befeuchtung spröder Lippen. Natürliche Formvollendung ohne starren «Duckface»-Effekt. Ab CHF 350.–." },
          { title: "Jawline & Kinnkontur", desc: "Präzise Straffung und Schärfung der Kieferlinie. Verleiht dem Profil mehr Kontur, kaschiert beginnende Hängebäckchen und schafft einen jugendlich-definierten Übergang zum Hals." },
          { title: "Wangenaufbau & Midface Lift", desc: "Wiederherstellung von jugendlichem Volumen auf den Wangenknochen. Hebt abgesunkenes Gewebe sanft an und mildert die Nasolabialfalten indirekt und nachhaltig ab." },
          { title: "Nasolabial- & Marionettenfalten", desc: "Direkte und sanfte Anhebung tiefer Falten zwischen Nase und Mundwinkeln sowie herabgezogener Mundwinkel. Lässt das Gesicht sofort erholter und freundlicher wirken." },
        ]} />

        <DoctorCard alt="Dipl. Arzt Awad Abuawad Experte für Hyaluron im Seefeld Zürich" role="Praxisleitung & Allgemeinmedizin FMH · Ästhetische Medizin">
          «Hyaluronsäure ist Kunst und fundierte Anatomie zugleich. Durch den Einsatz stumpfer Mikrokanülen vermeiden wir Blutergüsse und schonen sensible Gefässe. Für maximale Sicherheit steht bei uns immer Hylase zur Verfügung.»
        </DoctorCard>

        <h2>Behandlungsablauf & Sicherheit bei MedEsthec</h2>
        <Steps items={[
          { title: "Ärztliche Beratung & Symmetrieanalyse", desc: "Analyse Ihrer Gesichtszüge, Besprechung der gewünschten Lippen- oder Konturenform und Auswahl des optimalen Hyaluron-Präparats." },
          { title: "Schonende Vorbereitung & Lokalanästhesie", desc: "Auftragen einer hochwirksamen Betäubungscreme. Alle unsere Premium-Filler enthalten zusätzlich schmerzlinderndes Lidocain für maximalen Komfort." },
          { title: "Präzise Injektion mit Feinstkanülen", desc: "Schichtweiser, millimetergenauer Volumenaufbau mittels feiner Nadeln oder atraumatischer stumpfer Kanülen zur Minimierung von Gewebetraumata." },
          { title: "Sanfte Modellage & Nachsorge", desc: "Sanfte Formung des Gels durch den Arzt, beruhigende Kühlung und Verhaltenshinweise für die ersten 24 Stunden. Nachkontrolle nach 14 Tagen." },
        ]} />

        <h2>Häufige Fragen zu Hyaluron in Zürich Seefeld (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />

        <p className={s.disclaimer}>
          Ärztlicher Hinweis: Jede Behandlung erfolgt gemäss Schweizer Heilmittelgesetzgebung erst nach eingehender persönlicher Aufklärung, Anamnese und Indikationsstellung durch den behandelnden Arzt Dipl. Arzt Awad Abuawad.
        </p>
      </PageBody>
    </GermanPage>
  );
}
