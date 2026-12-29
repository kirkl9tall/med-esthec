"use client";
import { useState } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero, Tags } from "@/components/page";
import { BookingButton, Button, RingPhoto, Wrap } from "@/components/ui";
import { roundPhoto, type PhotoSrc } from "@/lib/photos";
import { useLang } from "@/lib/stored";
import s from "@/components/page/page.module.css";

type CvItem = { period: string; title: string; sub: string };
type TeamLangData = { role: string; desc: string; specialties: string[]; cv: CvItem[] | null };
type TeamMember = { name: string; img: PhotoSrc; de: TeamLangData; en: TeamLangData };

const teamMembers: TeamMember[] = [
  {
    name: "Dipl. Arzt Awad Abuawad",
    img: "/doc2.webp",
    de: {
      role: "Praxisleitung & Praktischer Arzt",
      desc: "Dipl. Arzt Awad Abuawad leitet MedEsthec als Praktischer Arzt. Er steht für höchste medizinische Behandlungsqualität, Schweizer Präzision und natürliche Ergebnisse ohne künstliche Übertreibung. Er spricht Deutsch und Arabisch.",
      specialties: ["Ästhetische Medizin", "Minimal-invasive Injektionen", "Faltenbehandlung & Hyaluron", "Endolifting Laser"],
      cv: [
        { period: "Seit 2024", title: "Praxisleitung MedEsthec Zürich", sub: "Zentren für ästhetische Medizin in Zürich Seefeld & Altstetten" },
        { period: "2018", title: "Eidgenössischer Titel Praktischer Arzt", sub: "" },
        { period: "Seit 2016", title: "In der Schweiz anerkannt", sub: "" },
        { period: "2014", title: "Staatsexamen in Deutschland", sub: "" },
      ],
    },
    en: {
      role: "Practice Director & General Practitioner (Praktischer Arzt)",
      desc: "Dipl. Arzt Awad Abuawad leads MedEsthec as a general practitioner (Praktischer Arzt). He stands for top medical treatment quality, Swiss precision and natural results without artificial exaggeration. He speaks German and Arabic.",
      specialties: ["Aesthetic Medicine", "Minimally Invasive Injectables", "Wrinkle Treatment & Hyaluron", "Endolifting Laser"],
      cv: [
        { period: "Since 2024", title: "Medical Director, MedEsthec Zurich", sub: "Aesthetic medicine centers in Zurich Seefeld & Altstetten" },
        { period: "2018", title: "Federal title Praktischer Arzt (general practitioner)", sub: "" },
        { period: "Since 2016", title: "Recognised in Switzerland", sub: "" },
        { period: "2014", title: "State examination in Germany", sub: "" },
      ],
    },
  },
];

export default function TeamPage() {
  const [lang, setLang] = useLang();
  const [expanded, setExpanded] = useState<string | null>(null);

  const t = {
    de: { tag: "Unser Team", title: "Ein Team,\ndem Sie vertrauen können", sub: "Wir heissen Sie herzlich Willkommen", book: "Termin vereinbaren", expertise: "Schwerpunkte", career: "Werdegang", showMore: "Werdegang anzeigen", showLess: "Schliessen" },
    en: { tag: "Our Team", title: "A team\nyou can trust", sub: "We warmly welcome you", book: "Book appointment", expertise: "Expertise", career: "Career", showMore: "Show career", showLess: "Close" },
  }[lang];

  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main>
        <PageHero tag={t.tag} title={t.title}>
          <p>{t.sub}</p>
        </PageHero>
        <Wrap className={s.section}>
          {teamMembers.map((m) => {
            const data = m[lang];
            const isExpanded = expanded === m.name;
            return (
              <article key={m.name} className={s.member}>
                <RingPhoto {...roundPhoto(m.img)} alt={m.name} preload sizes="(max-width: 900px) 80vw, 430px" />
                <div>
                  <p className={s.tag}>{data.role}</p>
                  <h2>{m.name}</h2>
                  <p>{data.desc}</p>

                  <h3>{t.expertise}</h3>
                  <Tags items={data.specialties} />

                  {data.cv && (
                    <>
                      <Button variant="alt" small className={s.toggle} aria-expanded={isExpanded}
                        onClick={() => setExpanded(isExpanded ? null : m.name)}>
                        {isExpanded ? `▲ ${t.showLess}` : `▼ ${t.showMore}`}
                      </Button>
                      {isExpanded && (
                        <>
                          <h3>{t.career}</h3>
                          <dl className={s.career}>
                            {data.cv.map((c) => (
                              <div key={c.period}>
                                <dt>{c.period}</dt>
                                <dd><strong>{c.title}</strong>{c.sub && <span>{c.sub}</span>}</dd>
                              </div>
                            ))}
                          </dl>
                        </>
                      )}
                    </>
                  )}
                  <div className={s.actions}><BookingButton>{t.book}</BookingButton></div>
                </div>
              </article>
            );
          })}
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
