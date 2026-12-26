import Link from "next/link";
import { BookingButton, Card, PhoneButton } from "@/components/ui";
import { CardGrid, FactsCard, GermanPage, PageBody, PageHero, SideBox } from "@/components/page";
import s from "@/components/page/page.module.css";

const stats = [
  { value: "15+", label: "Jahre Erfahrung" },
  { value: "2", label: "Zürcher Standorte" },
  { value: "100%", label: "Minimal-invasiv" },
  { value: "4.9 ★", label: "Patientenwertung" },
];

const pillars = [
  { icon: "🌿", title: "Natürlichkeit zuerst", text: "Keine übertriebenen Konturen. Wir betonen Ihre individuellen Vorzüge und glätten Falten so dezent, dass Ihr Gesicht frisch und lebendig bleibt." },
  { icon: "🔬", title: "Medizinische Evidenz", text: "Wir verwenden ausnahmslos in der Schweiz zugelassene, klinisch geprüfte Originalpräparate führender Hersteller (wie Juvederm®, Restylane® und Neauvia®)." },
  { icon: "🤝", title: "Ehrliche Beratung", text: "Vor jedem Eingriff analysieren wir Ihre Wünsche eingehend. Wenn eine Behandlung aus anatomischen Gründen nicht ratsam ist, sprechen wir dies transparent und partnerschaftlich an." },
  { icon: "⏱️", title: "Ohne Ausfallzeit", text: "Unsere Verfahren sind darauf ausgelegt, minimale bis gar keine Ausfallzeiten zu verursachen («Lunchtime Treatments»), damit Sie schnell in Ihren Alltag zurückkehren können." },
];

const places = [
  {
    name: "Hauptpraxis Seefeld (Kreis 8)",
    street: "Seefeldstrasse 187, 8008 Zürich",
    text: "Ruhige und diskrete Praxisatmosphäre in Seenähe. Ideal erreichbar aus Riesbach, Küsnacht, Zollikon und Zürich City.",
    travel: [
      "Tram 2 und 4 (Haltestellen Fröhlichstrasse / Wildbach)",
      "S-Bahn Bahnhof Tiefenbrunnen (ca. 4 Gehminuten)",
      "Öffentliche Parkplätze (blaue & weisse Zone)",
    ],
  },
  {
    name: "Standort Altstetten (Kreis 9)",
    street: "Badenerstrasse 621, 8048 Zürich",
    text: "Modernste Behandlungsräume im boomenden Zürcher Westen. Optimal für Patienten aus Altstetten, Albisrieden, Schlieren und dem Limmattal.",
    travel: [
      "Tram 2 (Haltestelle Kappeli)",
      "S-Bahn Bahnhof Zürich Altstetten (ca. 5 Gehminuten)",
      "Parkhäuser und Parkplätze in unmittelbarer Nähe",
    ],
  },
];

const services = [
  { slug: "falten", name: "Faltenbehandlung", text: "Sanfte Faltenglättung", link: "Mehr erfahren →" },
  { slug: "hyaluron", name: "Hyaluronsäure", text: "Lippen & Volumen", link: "ab CHF 450.– →" },
  { slug: "endolifting", name: "Endolifting", text: "Laser-Straffung ohne OP", link: "ab CHF 1'400.– →" },
  { slug: "prp", name: "PRP Vampir Lifting", text: "Eigenbluttherapie", link: "ab CHF 350.– →" },
  { slug: "lipolyse", name: "Lipolyse", text: "Fett-weg-Spritze ohne OP", link: "ab CHF 300.– →" },
  { slug: "mesotherapie", name: "Mesotherapie", text: "Tiefenhydratation", link: "CHF 300.– →" },
];

const facts = [
  { label: "Praxisleitung", val: "Dipl. Arzt Awad Abuawad" },
  { label: "Qualifikation", val: "Allgemeinmedizin FMH" },
  { label: "Telefon", val: "044 244 09 90" },
  { label: "E-Mail", val: "info@med-esthec.ch" },
  { label: "Sprechzeiten", val: "Mi & Fr 14–18 | Sa 10–18" },
];

export default function UeberUnsPage() {
  return (
    <GermanPage>
      <PageHero
        tag="Ärztliche Leitung & Philosophie"
        title="Über MedEsthec Zürich"
        photo={{ src: "/doc2.webp", alt: "Dipl. Arzt Awad Abuawad — Praxisleiter MedEsthec Zürich" }}
        caption={<><strong>Dipl. Arzt Awad Abuawad</strong> · Praxisleitung MedEsthec</>}
        actions={<><BookingButton>Termin online vereinbaren</BookingButton><PhoneButton /></>}
      >
        <p>
          Willkommen bei MedEsthec — Ihrer Praxis für evidenzbasierte, minimal-invasive ästhetische Medizin in Zürich. Geleitet von <strong>Dipl. Arzt Awad Abuawad</strong> (Allgemeinmedizin FMH), verbinden wir fundiertes medizinisches Fachwissen mit feinem Sinn für natürliche Proportionen und individuelle Harmonie.
        </p>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard title="Praxisdaten & Kontakt" facts={facts} book="Beratungstermin buchen" />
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
        <h2>Herzlich willkommen bei MedEsthec</h2>
        <p>
          Schönheit ist kein standardisiertes Ideal, sondern der harmonische Ausdruck Ihrer eigenen Persönlichkeit, Vitalität und Lebensfreude. In unserer Praxis in <strong>Zürich Seefeld</strong> und unserem Zweitstandort in <strong>Zürich Altstetten</strong> empfangen wir Sie in einer diskreten, vertrauensvollen Atmosphäre. Mein Anliegen als Arzt ist es, Ihnen zu einem erholten, frischen Aussehen zu verhelfen — ganz ohne operative Eingriffe, ohne Skalpell und ohne die Risiken einer Vollnarkose.
        </p>
        <blockquote className={s.bigQuote}>
          «Echte Ästhetik verändert nicht Ihr Gesicht — sie bringt Ihre natürliche Ausstrahlung wieder zur vollen Entfaltung.»
        </blockquote>

        <h2>Ärztliche Leitung: Dipl. Arzt Awad Abuawad</h2>
        <p>
          Als eidgenössisch diplomierter Arzt und Facharzt für Allgemeinmedizin FMH verfügt Dipl. Arzt Awad Abuawad über mehr als 15 Jahre Praxiserfahrung in der Schweizer Grundversorgung und ästhetischen Medizin. Sein fundiertes anatomisches Wissen über die Gesichtsmuskulatur, Nervenbahnen und Gefässstrukturen garantiert Ihnen höchste Behandlungssicherheit bei jeder Injektion und Laseranwendung.
        </p>
        <p>
          Durch kontinuierliche Weiterbildung an anerkannten medizinischen Akademien in der Schweiz und international hält er das Behandlungsspektrum von MedEsthec stets auf dem neuesten Stand der klinischen Forschung. Seine Behandlungsphilosophie ist geprägt von Schweizer Präzision, Empathie und der Überzeugung, dass bei ästhetischen Interventionen weniger oft mehr ist.
        </p>
        <dl className={s.stats}>
          {stats.map((stat) => (
            <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
          ))}
        </dl>

        <h2>Unsere Philosophie: 4 Säulen für Ihre Sicherheit</h2>
        <CardGrid>
          {pillars.map((pillar) => (
            <Card key={pillar.title}>
              <span className={s.icon} aria-hidden="true">{pillar.icon}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </Card>
          ))}
        </CardGrid>

        <h2>Zwei Praxisstandorte in Zürich</h2>
        <p>
          Um unseren Patientinnen und Patienten im gesamten Grossraum Zürich kurze Wege zu ermöglichen, praktiziert MedEsthec an zwei erstklassig angebundenen Standorten:
        </p>
        <CardGrid>
          {places.map((place) => (
            <Card key={place.name} className={s.blush}>
              <h3>{place.name}</h3>
              <p><strong>{place.street}</strong></p>
              <p>{place.text}</p>
              <ul className={s.list}>{place.travel.map((way) => <li key={way}>{way}</li>)}</ul>
            </Card>
          ))}
        </CardGrid>

        <h2>Unser Behandlungsspektrum</h2>
        <p>
          Entdecken Sie unsere beliebtesten medizinisch-ästhetischen Leistungen und vereinbaren Sie ein individuelles Beratungsgespräch:
        </p>
        <ul className={s.services}>
          {services.map((item) => (
            <li key={item.slug}>
              <Link href={`/behandlungen/${item.slug}`}>
                <span><strong>{item.name}</strong> — {item.text}</span>
                <span>{item.link}</span>
              </Link>
            </li>
          ))}
        </ul>
      </PageBody>
    </GermanPage>
  );
}
