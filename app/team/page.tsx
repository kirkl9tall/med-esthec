"use client";
import { useState } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero, Tags } from "@/components/page";
import { BookingButton, Button, RingPhoto, Wrap } from "@/components/ui";
import { roundPhoto, type PhotoSrc } from "@/lib/photos";
import type { Lang } from "@/lib/site";
import s from "@/components/page/page.module.css";

type CvItem = { period: string; title: string; sub: string };
type TeamLangData = { role: string; desc: string; specialties: string[]; cv: CvItem[] | null };
type TeamMember = { name: string; img: PhotoSrc; de: TeamLangData; en: TeamLangData };

const teamMembers: TeamMember[] = [
  {
    name: "Dipl. Arzt Awad Abuawad",
    img: "/doc2.webp",
    de: {
      role: "Praxisleitung & Allgemeinmedizin FMH",
      desc: "Als Praxisleiter verbindet Dipl. Arzt Awad Abuawad über 20 Jahre fundierte klinische Praxiserfahrung mit spezialisierter Expertise in der modernen ästhetischen Medizin. Er steht für höchste medizinische Behandlungsqualität, Schweizer Präzision und natürliche Ergebnisse ohne künstliche Übertreibung. Eidgenössisches Diplom und FMH-Anerkennung in der Schweiz.",
      specialties: ["Allgemeinmedizin FMH", "Ästhetische Medizin", "Minimal-invasive Injektionen", "Faltenbehandlung & Hyaluron", "Endolifting Laser"],
      cv: [
        { period: "Seit 2024", title: "Praxisleitung MedEsthec Zürich", sub: "Zentren für ästhetische Medizin in Zürich Seefeld & Altstetten" },
        { period: "Über 20 Jahre", title: "Ambulante medizinische Grundversorgung", sub: "Klinische Praxiserfahrung und Praxisverbund im Kanton Zürich" },
        { period: "Klinische Weiterbildung", title: "Innere Medizin, Chirurgie & Notfallmedizin", sub: "Fundierte Spitalausbildung und klinische Rotationen" },
        { period: "Studium & Diplom", title: "Eidgenössisches Diplom in Medizin (Schweiz)", sub: "Anerkennung FMH für Allgemeinmedizin und ambulante Behandlungen" },
      ],
    },
    en: {
      role: "Practice Director & General Medicine FMH",
      desc: "As medical director, Dipl. Arzt Awad Abuawad combines over 20 years of clinical medical experience with specialized expertise in advanced aesthetic medicine. He stands for top Swiss medical treatment standards, natural outcomes, and patient-centered care. Federal medical diploma and FMH recognition in Switzerland.",
      specialties: ["General Medicine FMH", "Aesthetic Medicine", "Minimally Invasive Injectables", "Wrinkle Treatment & Hyaluron", "Endolifting Laser"],
      cv: [
        { period: "Since 2024", title: "Medical Director, MedEsthec Zurich", sub: "Aesthetic medicine centers in Zurich Seefeld & Altstetten" },
        { period: "Over 20 Years", title: "Outpatient Medical Care in Canton Zurich", sub: "Extensive clinical practice and medical network leadership" },
        { period: "Clinical Residency", title: "Internal Medicine, Surgery & Emergency Care", sub: "Comprehensive hospital rotations and clinical training" },
        { period: "Medical Degree", title: "Federal Diploma in Medicine (Switzerland)", sub: "FMH certified for primary care and aesthetic procedures" },
      ],
    },
  },
];

export default function TeamPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [expanded, setExpanded] = useState<string | null>(null);

  const t = {
    de: { tag: "Unser Team", title: "Experten,\ndenen Sie vertrauen können", sub: "Wir heissen Sie herzlich Willkommen", book: "Termin vereinbaren", expertise: "Schwerpunkte", career: "Werdegang", showMore: "Werdegang anzeigen", showLess: "Schliessen" },
    en: { tag: "Our Team", title: "Experts\nyou can trust", sub: "We warmly welcome you", book: "Book appointment", expertise: "Expertise", career: "Career", showMore: "Show career", showLess: "Close" },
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
