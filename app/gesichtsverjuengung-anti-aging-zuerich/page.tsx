import { BookingButton, Card, Faq, PhoneButton } from "@/components/ui";
import { CardGrid, Crumbs, FactsCard, GermanPage, PageBody, PageHero, SideBox, Tags } from "@/components/page";
import s from "@/components/page/page.module.css";

const faqs = [
  {
    q: "Gibt es garantierte Behandlungserfolge bei der Gesichtsverjüngung?",
    a: "Nein. Gesetzlich und medizinisch dürfen und können keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Jede Haut reagiert biologisch individuell abhängig von Alter, Gewebeelastizität und Lebensweise. In einer fundierten Vorabberatung definieren wir realistische Ziele.",
  },
  {
    q: "Welche Methoden eignen sich zur Behandlung feiner Falten?",
    a: "Feine Knitterfältchen und Trockenheitsfalten sprechen besonders gut auf Skinbooster (Tiefenhydratation), PRP-Eigenbluttherapie, Radiofrequenz-Microneedling (SecretPro) oder therapeutische ZO® Skin Health Protokolle an.",
  },
  {
    q: "Wie lange halten die Resultate an?",
    a: "Je nach Verfahren: Hyaluron und Skinbooster halten 6–12 Monate, während apparative Kollagenstimulatoren (Endolift, Sculptra, SecretPro) die Gewebestruktur für 12 bis 24 Monate verbessern können.",
  },
  {
    q: "An welchen Standorten wird die Behandlung angeboten?",
    a: "Die ärztliche Gesichtsverjüngung steht Ihnen im Praxennetzwerk Jerumed an drei Standorten offen: Zürich Altstetten (Badenerstrasse 621), Zürich Seefeld (Seefeldstrasse 187) und Dübendorf (Leepüntstrasse 5).",
  },
];

const procedures = [
  {
    title: "Hyaluronsäure-Filler",
    desc: "Gezielter Volumenaufbau bei altersbedingtem Gewebeverlust in Wangen, Schläfen und Nasolabialfalten sowie natürliche Konturierung der Lippen und Jawline.",
  },
  {
    title: "Skinbooster & Biorevitalisierung",
    desc: "Mikroinjektionen unvernetzter Hyaluronsäure für porentiefe Feuchtigkeitsdepots, gesteigerte Hautelastizität und die spürbare Glättung feiner Knitterfältchen.",
  },
  {
    title: "PRP-Eigenbluttherapie (Vampir-Lifting)",
    desc: "100 % körpereigene Zellerneuerung: Zentrifugiertes Thrombozytenplasma aktiviert natürliche Wachstumsfaktoren für eine biologische Geweberegeneration.",
  },
  {
    title: "Endolifting Laser (Endolift®)",
    desc: "Minimal-invasive interstitielle Laserstraffung zur Festigung der unteren Gesichtskonturen, Jawline und des Halses ohne operativen Schnitt.",
  },
  {
    title: "SecretPro RF-Microneedling & CO₂-Laser",
    desc: "Duale Technologie zur intensiven Kollageninduktion: Verfeinert unruhige Hauttextur, verkleinert Poren und glättet sonnengeschädigte Hautstrukturen.",
  },
  {
    title: "Biostimulatoren (Sculptra® & Polynukleotide)",
    desc: "Progressive, langanhaltende Kollagenneogenese durch Poly-L-Milchsäure und Nukleotide für Festigkeit und Dichte tief im Bindegewebe.",
  },
  {
    title: "ZO® Skin Health Medizinische Pflege",
    desc: "Dermatologische Hautreprogrammierung nach Dr. Zein Obagi: Hochdosiertes Retinol und Antioxidantien stabilisieren die Barrierefunktion dauerhaft.",
  },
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

export default function GesichtsverjuengungPage() {
  return (
    <GermanPage>
      <PageHero
        top={<Crumbs current="Gesichtsverjüngung Zürich" />}
        tag="Jerumed Ästhetik · Ärztliche Faltenbehandlung"
        title="Gesichtsverjüngung und Anti-Aging Zürich | Jerumed"
        photo={{ src: "/zo_skinhealth.webp", alt: "Gesichtsverjüngung und Anti-Aging Zürich – Jerumed Ästhetik" }}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton>044 244 09 90</PhoneButton></>}
      >
        <div className={s.notice}>
          <p><strong>Wichtiger medizinischer Hinweis</strong></p>
          <p>
            Die biologische Gewebereaktion, Haltbarkeit und das optische Ergebnis variieren individuell je nach Hautzustand, Alter, Lebensstil und Genetik. Es dürfen keine garantierten Verjüngungs- oder Behandlungserfolge versprochen werden. Vor jedem Eingriff erfolgt eine sorgfältige ärztliche Beratung zur Definition realistischer Behandlungsziele.
          </p>
        </div>

        <p>
          Gezielte <strong>Gesichtsverjüngung Zürich</strong>, schonende <strong>Anti-Aging Behandlung Zürich</strong> und fundierte <strong>Hautverjüngung Gesicht</strong>. Entdecken Sie Verfahren zur <strong>Behandlung feiner Falten</strong> und professionelle <strong>ästhetische Gesichtsbehandlung Zürich</strong> unter erfahrener ärztlicher Leitung.
        </p>

        <Tags items={[
          "Gesichtsverjüngung Zürich",
          "Anti-Aging Behandlung Zürich",
          "Hautverjüngung Gesicht",
          "Behandlung feiner Falten",
          "Ästhetische Gesichtsbehandlung Zürich",
        ]} />
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard
              title="Behandlungsübersicht"
              book="Termin online vereinbaren"
              facts={[
                { label: "Ärztliche Leitung", val: "Erfahrene FMH-Ärzte" },
                { label: "Erfolgsgarantie", val: "Keine (individuell)" },
                { label: "Materialien", val: "100% Original CE" },
                { label: "Beratung", val: "Vor jeder Behandlung" },
                { label: "Termin", val: "Online / 044 244 09 90" },
              ]}
            />
            <SideBox title="Praxisstandorte Jerumed">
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
        <h2>Einzeln erläuterte Behandlungsverfahren</h2>
        <p>
          In den Praxen von Jerumed Ästhetik setzen wir auf tatsächlich verfügbare, evidenzbasierte Methoden der modernen ästhetischen Medizin:
        </p>
        <CardGrid items={procedures} />

        <h2>Standorte im Praxennetzwerk Jerumed</h2>
        <p>
          Unsere ärztlichen Konsultationen und Behandlungen zur Gesichtsverjüngung stehen Ihnen an drei vernetzten Standorten zur Verfügung:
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
