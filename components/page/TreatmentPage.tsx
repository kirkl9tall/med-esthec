import Link from "next/link";
import { BookingButton, Card, Faq, Leaf, PhoneButton, RoundPhoto, Wrap, type FaqItem } from "@/components/ui";
import { roundPhoto, type PhotoSrc } from "@/lib/photos";
import {
  CardGrid, DoctorCard, FactsCard, GermanPage, PageBody, PageHero, SideBox, Steps, type Fact, type TextItem,
} from ".";
import RatgeberBox from "./RatgeberBox";
import s from "./page.module.css";

/* The page shows the first four, without the treatment it is about. */
const MORE: { slug: string; name: string; photo: PhotoSrc }[] = [
  { slug: "beratung", name: "Ärztliche Beratung", photo: "/beratung.webp" },
  { slug: "hyaluron", name: "Hyaluron / Filler", photo: "/hyaluron.jpg" },
  { slug: "endolifting", name: "Endolifting Laser", photo: "/biorevitalisierung.webp" },
  { slug: "secretpro", name: "SecretPro RF & CO₂", photo: "/secretpro.webp" },
  { slug: "sculptra", name: "Sculptra® Biostimulator", photo: "/sculptra.webp" },
];

const CHECKS = [
  "✓ Schweizer Fachkompetenz (FMH)",
  "✓ Evidenzbasierte Ästhetik",
  "✓ Höchste Schweizer Sicherheitsstandards",
  "✓ Zentrale Lage in Zürich Seefeld",
];

/** Shows the parts between ** in bold. */
const withBold = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export interface Treatment {
  slug: string;
  tag: string;
  title: string;
  intro: string;
  photo: PhotoSrc;
  /** `lead` and `text` may contain **bold** parts. */
  about: { title?: string; lead: string; text: string };
  zones: { title: string; text?: string; items: TextItem[] };
  steps: { title: string; text?: string; items: TextItem[] };
  dos?: string[];
  donts?: string[];
  faqs: FaqItem[];
  facts: Fact[];
  factsTitle?: string;
  factsNote?: string;
}

export default function TreatmentPage({
  slug, tag, title, intro, photo, about, zones, steps, dos, donts, faqs, facts,
  factsTitle = "Behandlungsfakten", factsNote = "Diskrete, persönliche Behandlung",
}: Treatment) {
  return (
    <GermanPage>
      <PageHero
        top={<Link href="/behandlungen" className={s.back}>← Alle Behandlungen</Link>}
        tag={tag}
        title={title}
        photo={{ src: photo, alt: `${title} — MedEsthec Zürich` }}
        caption={<><strong>Dipl. Arzt Awad Abuawad</strong> · Seefeldstrasse 187, 8008 Zürich</>}
        actions={<><BookingButton>Online Termin buchen</BookingButton><PhoneButton /></>}
      >
        <p>{intro}</p>
        <ul className={s.checks}>{CHECKS.map((text) => <li key={text}>{text}</li>)}</ul>
      </PageHero>

      <PageBody
        aside={
          <>
            <FactsCard title={factsTitle} facts={facts} book="Termin online vereinbaren" note={factsNote} />
            <SideBox title="Standort Zürich Seefeld">
              <p><strong>MedEsthec Zürich</strong></p>
              <p>Seefeldstrasse 187<br />8008 Zürich (Kreis 8)</p>
              <p>
                <strong>ÖV:</strong> Tram 2 & 4 bis Fröhlichstrasse / Wildbach<br />
                <strong>S-Bahn:</strong> Bahnhof Tiefenbrunnen (3 Min. Fussweg)<br />
                <strong>Parkplätze:</strong> Weisse Zone direkt in der Seefeldstrasse
              </p>
            </SideBox>
            <RatgeberBox treatment={slug} />
          </>
        }
      >
        <h2>{about.title ?? "Was zeichnet die Behandlung bei MedEsthec in Zürich aus?"}</h2>
        <p className={s.lead}>{withBold(about.lead)}</p>
        <p>{withBold(about.text)}</p>

        <h2>{zones.title}</h2>
        <p>
          {zones.text ?? "Jeder Mensch besitzt eine einzigartige Anatomie und individuelle Wünsche. In unserer Praxis an der Seefeldstrasse 187 stimmen wir jede Behandlung exakt auf Ihr Profil ab:"}
        </p>
        <CardGrid items={zones.items} />

        <h2>{steps.title}</h2>
        <p>
          {steps.text ?? "Transparenz, Sicherheit und Komfort stehen bei MedEsthec im Mittelpunkt. Ihr Behandlungspfad ist klar strukturiert:"}
        </p>
        <Steps items={steps.items} />

        {dos && donts && (
          <>
            <h2>Vorbereitung & Verhaltensregeln nach der Behandlung</h2>
            <p>
              Für ein optimales, langanhaltendes Behandlungsergebnis und eine rasche, komplikationsfreie Regeneration bitten wir Sie, folgende ärztliche Verhaltensregeln zu beachten:
            </p>
            <CardGrid>
              <Card>
                <h3>{"Empfohlen (Do's)"}</h3>
                <ul className={s.list}>{dos.map((text) => <li key={text}>{text}</li>)}</ul>
              </Card>
              <Card className={s.blush}>
                <h3>{"Zu vermeiden (Don'ts)"}</h3>
                <ul className={s.list}>{donts.map((text) => <li key={text}>{text}</li>)}</ul>
              </Card>
            </CardGrid>
          </>
        )}

        <DoctorCard alt="Dipl. Arzt Awad Abuawad" role="Praxisleiter & Facharzt für Allgemeine Innere Medizin FMH">
          «In der ästhetischen Medizin geht es nicht um künstliche Veränderungen, sondern darum, Ihre natürliche Frische und Harmonie zu betonen. Mit fundiertem medizinischen Wissen und feinsten Techniken erzielen wir Ergebnisse, die erholt und authentisch wirken.»
        </DoctorCard>

        <h2>Häufig gestellte Fragen (FAQ)</h2>
        <Faq items={faqs} className={s.faq} />
      </PageBody>

      <section className={s.more}>
        <Leaf className={s.moreLeaf} />
        <Wrap>
          <p className={s.tag}>Ganzheitliche Ästhetik</p>
          <h2>Weitere Behandlungen bei MedEsthec</h2>
          <div className={s.moreGrid}>
            {MORE.filter((item) => item.slug !== slug).slice(0, 4).map((item) => (
              <Link href={`/behandlungen/${item.slug}`} key={item.slug}>
                <RoundPhoto {...roundPhoto(item.photo)} alt="" sizes="(max-width: 1024px) 260px, 320px" />
                <h3>{item.name}</h3>
                <span>Mehr erfahren →</span>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>
    </GermanPage>
  );
}
