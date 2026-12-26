import { BookingButton, Card, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps, Tags } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Wie lange dauert eine professionelle Gesichtsreinigung?",
    a: "Die Behandlungsdauer liegt bei ca. 60 Minuten. Je nach Hautzustand und Umfang der Ausreinigung dauert die Sitzung zwischen 45 und 75 Minuten.",
  },
  {
    q: "Welche Methoden kommen bei Jerumed Ästhetik zum Einsatz?",
    a: "Wir setzen auf tatsächlich bewährte Methoden: dermatologische Hautanalyse, Porenöffnung mit Enzymdampf, sterile manuelle Ausreinigung, apparative Aquafacial-Tiefenreinigung, medizinische Fruchtsäurepeelings sowie beruhigende ZO® Skin Health Wirkstoffkonzentrate.",
  },
  {
    q: "An welchen Standorten wird die Behandlung angeboten?",
    a: "Die Gesichtsreinigung wird im gesamten Jerumed Praxisnetzwerk angeboten: Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187) und Dübendorf (Leepüntstrasse 5).",
  },
  {
    q: "Wie buche ich einen Termin?",
    a: "Sie können Ihren Termin bequem online über unser Buchungssystem wählen oder telefonisch unter 044 244 09 90 anfragen.",
  },
  {
    q: "Gibt es eine Ausfallzeit nach der Tiefenreinigung?",
    a: "Nein. Eine leichte, vorübergehende Rötung nach intensiver Ausreinigung klingt dank beruhigender Wirkstoffmaske rasch ab. Sie sind am selben Tag voll gesellschaftsfähig.",
  },
];

const methods = [
  {
    title: "Medizinische Tiefenreinigung & Ausreinigung",
    desc: "Sterile Beseitigung von Mitessern, Talgüberproduktion und verstopften Poren für eine spürbar geklärte Hautoberfläche.",
  },
  {
    title: "Aquafacial & apparative Hydro-Reinigung",
    desc: "Schmerzfreies Vakuum-Verfahren zur intensiven Porensäuberung bei gleichzeitiger Einschleusung von Hyaluronsäure und Vitaminen.",
  },
  {
    title: "Sanfte Fruchtsäure- & Enzympeelings",
    desc: "Gezielte Exfoliation zur sanften Ablösung abgestorbener Hautschüppchen und Stimulation der Zellerneuerung.",
  },
  {
    title: "ZO® Skin Health Pflegekonzepte",
    desc: "Hochwirksame dermatologische Pflegeprotokolle nach Dr. Zein Obagi für eine gesunde, widerstandsfähige Hautbarriere.",
  },
];

const steps = [
  { title: "Hautanalyse", desc: "Bestimmung des individuellen Hauttyps, Feuchtigkeitsstatus und der Talgdrüsenaktivität." },
  { title: "Vorbereitung", desc: "Gründliche Reinigung und enzymatisches Erweichen der Hornschicht zur Porenöffnung." },
  { title: "Tiefenreinigung", desc: "Sterile manuelle Ausreinigung von Unreinheiten sowie apparative Tiefenbefreiung der Poren." },
  { title: "Wirkstoffmaske", desc: "Beruhigende Intensivmaske und Einschleusung feuchtigkeitsspendender Antioxidantien." },
  { title: "Abschlusspflege", desc: "Medizinischer UV-Lichtschutz (SPF 50+) und individuelle Pflegetipps für Ihre tägliche Routine." },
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
];

export default function GesichtsreinigungZuerichPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Gesichtsreinigung Zürich" />}
        tag="Jerumed Ästhetik · Tiefenreinigung Gesicht"
        title="Professionelle Gesichtsreinigung Zürich | Jerumed Ästhetik"
        photo={{ src: "/zo_skinhealth.webp", alt: "Professionelle Gesichtsreinigung Zürich – Jerumed Ästhetik" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <p>
          Erleben Sie hochwirksame <strong>Tiefenreinigung Gesicht Zürich</strong> und professionelle <strong>Hautpflege und Gesichtsreinigung</strong>. Unsere Fachkräfte für <strong>kosmetische Gesichtsbehandlung</strong> befreien die Haut von Verhornungen, Talgüberproduktion und Unreinheiten für ein klares, ebenmässiges Hautbild.
        </p>

        <Tags items={[
          "Professionelle Gesichtsreinigung Zürich",
          "Tiefenreinigung Gesicht Zürich",
          "Kosmetische Gesichtsbehandlung",
          "Hautpflege und Gesichtsreinigung",
          "Gesichtsreinigung Altstetten, Seefeld und Dübendorf",
        ]} />
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Behandlungsüberblick"
              book="Termin online vereinbaren"
              facts={[
                { label: "Behandlungsdauer", val: "ca. 60 Minuten" },
                { label: "Intervall", val: "Alle 4–6 Wochen" },
                { label: "Ausfallzeit", val: "Keine" },
                { label: "Hauttyp", val: "Alle Hauttypen" },
                { label: "Termin", val: "Online / Telefon" },
              ]}
            />
            <SideBox title="Terminbuchung & Standorte">
              <p>
                <strong>Jerumed Ästhetik</strong><br />
                📞 044 244 09 90<br />
                ✉️ jerumed@hin.ch<br /><br />
                Standorte:<br />
                • Zürich Altstetten (Badenerstr. 621)<br />
                • Zürich Seefeld (Seefeldstr. 187)<br />
                • Dübendorf (Leepüntstr. 5)
              </p>
            </SideBox>
          </>
        }
      >
        <h2>Angebotene Behandlungsmethoden</h2>
        <p>
          Jerumed Ästhetik verbindet medizinische Dermatologie mit fortschrittlicher Kosmetik. Wir setzen auf tatsächliche, wissenschaftlich fundierte Behandlungsmethoden:
        </p>
        <CardGrid items={methods} />

        <h2>Ablauf der Gesichtsreinigung</h2>
        <p>
          Die Behandlung folgt einem strukturierten, fünfstufigen Protokoll zur optimalen Regeneration Ihrer Haut:
        </p>
        <Steps items={steps} />

        <h2>Standorte im Praxennetzwerk Jerumed</h2>
        <p>
          <strong>Gesichtsreinigung Altstetten, Seefeld und Dübendorf</strong>: Wählen Sie den für Sie am besten erreichbaren Standort:
        </p>
        <CardGrid>
          {locations.map((loc) => (
            <Card key={loc.name}>
              <h3>{loc.name}</h3>
              <p>{loc.addr} · Tel: {loc.tel}</p>
              <a href={loc.link} target="_blank" rel="noopener noreferrer">Standortdetails auf Praxen Jerumed ↗</a>
            </Card>
          ))}
        </CardGrid>

        <h2>Häufig gestellte Fragen (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>
    </GermanPage>
  );
}
