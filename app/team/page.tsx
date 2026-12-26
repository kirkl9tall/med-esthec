"use client";
import { useState } from "react";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

type CvItem = { period: string; title: string; sub: string };
type TeamLangData = { role: string; desc: string; specialties: string[]; cv: CvItem[] | null };
type TeamMember = { name: string; img: string; de: TeamLangData; en: TeamLangData };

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
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root { --beige:#f5f0e8;--beige2:#ede7db;--rose:#e8c4b8;--rosedark:#b87060;--sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--dark:#2a2a2a;--text:#444;--muted:#888;--white:#fff;--border:#ddd6cc; }
        body { font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300; }

        .t-hero{background:var(--beige);padding:80px 80px 60px;}
        .t-hero-inner{max-width:1280px;margin:0 auto;}
        .t-tag{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);margin-bottom:16px;display:flex;align-items:center;gap:10px;}
        .t-tag::before{content:'';width:28px;height:1px;background:var(--rosedark);}

        .t-body{padding:80px 80px 100px;background:white;}
        .t-body-inner{max-width:1280px;margin:0 auto;}
        .t-subtitle{font-family:var(--font-dm-serif),serif;font-size:clamp(24px,3vw,36px);color:var(--sage2);text-align:center;margin-bottom:60px;}

        .t-grid{display:grid;grid-template-columns:minmax(auto,620px);justify-content:center;gap:32px;}
        .t-card{background:var(--cream);border-radius:6px;overflow:hidden;border:1px solid var(--border);transition:box-shadow 0.3s;}
        .t-card:hover{box-shadow:0 12px 40px rgba(0,0,0,0.08);}
        .t-card-img{width:100%;height:460px;object-fit:cover;object-position:top center;display:block;}
        .t-card-body{padding:36px;}
        .t-card-role{font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:var(--rosedark);margin-bottom:8px;}
        .t-card-name{font-family:var(--font-dm-serif),serif;font-size:26px;color:var(--sage2);margin-bottom:16px;}
        .t-card-desc{font-size:14px;color:var(--muted);line-height:1.85;margin-bottom:24px;}

        .t-label{font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;display:block;}
        .t-specialties{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px;}
        .t-specialty{font-size:11px;padding:5px 12px;background:var(--beige2);color:var(--sage2);border-radius:2px;letter-spacing:0.04em;}

        .t-cv-item{display:flex;gap:16px;padding:12px 0;border-top:1px solid var(--border);}
        .t-cv-period{font-size:11px;color:var(--muted);min-width:130px;padding-top:2px;flex-shrink:0;}
        .t-cv-title{font-size:13px;color:var(--sage2);font-weight:500;line-height:1.4;}
        .t-cv-sub{font-size:12px;color:var(--muted);margin-top:2px;}

        .t-toggle{background:none;border:1px solid var(--border);cursor:pointer;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:var(--sage2);font-family:inherit;padding:9px 18px;border-radius:2px;margin-bottom:8px;transition:all 0.2s;}
        .t-toggle:hover{border-color:var(--rosedark);color:var(--rosedark);}

        .t-book{display:inline-block;margin-top:20px;padding:13px 32px;background:var(--sage);color:white;text-decoration:none;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;transition:background 0.3s;}
        .t-book:hover{background:var(--rosedark);}

        @media(max-width:960px){
          .t-hero{padding:60px 28px 40px;}
          .t-body{padding:48px 28px 80px;}
          .t-grid{grid-template-columns:1fr;gap:24px;}
          .t-card-img{height:380px;}
          .t-cv-period{min-width:100px;}
        }
        @media(max-width:600px){
          .t-hero{padding:48px 20px 36px;}
          .t-body{padding:36px 16px 60px;}
          .t-card-img{height:300px;}
          .t-card-body{padding:24px 20px;}
          .t-card-name{font-size:22px;}
          .t-cv-item{flex-direction:column;gap:4px;}
          .t-cv-period{min-width:auto;}
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <main role="main">
      <div className="t-hero">
        <div className="t-hero-inner">
          <div className="t-tag">{t.tag}</div>
          <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(36px,5vw,72px)",color:"var(--sage2)",fontWeight:400,lineHeight:1.1,whiteSpace:"pre-line"}}>
            {t.title}
          </h1>
        </div>
      </div>

      <div className="t-body">
        <div className="t-body-inner">
          <div className="t-subtitle">{t.sub}</div>
          <div className="t-grid" style={teamMembers.length === 1 ? {gridTemplateColumns:"minmax(0,560px)",justifyContent:"center"} : undefined}>
            {teamMembers.map(m => {
              const data = lang === "de" ? m.de : m.en;
              const isExpanded = expanded === m.name;
              return (
                <div key={m.name} className="t-card">
                  <img src={m.img} alt={m.name} className="t-card-img" />
                  <div className="t-card-body">
                    <div className="t-card-role">{data.role}</div>
                    <div className="t-card-name">{m.name}</div>
                    <p className="t-card-desc">{data.desc}</p>

                    <span className="t-label">{t.expertise}</span>
                    <div className="t-specialties">
                      {data.specialties.map(s => <span key={s} className="t-specialty">{s}</span>)}
                    </div>

                    {data.cv && (
                      <>
                        <button
                          className="t-toggle"
                          aria-expanded={isExpanded}
                          aria-label={`${t.career} für ${m.name}`}
                          onClick={() => setExpanded(isExpanded ? null : m.name)}
                        >
                          {isExpanded ? `▲ ${t.showLess}` : `▼ ${t.showMore}`}
                        </button>
                        {isExpanded && (
                          <div style={{marginTop:8}}>
                            <span className="t-label">{t.career}</span>
                            {data.cv.map(c => (
                              <div key={c.period} className="t-cv-item">
                                <div className="t-cv-period">{c.period}</div>
                                <div>
                                  <div className="t-cv-title">{c.title}</div>
                                  {c.sub && <div className="t-cv-sub">{c.sub}</div>}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                      target="_blank" rel="noopener noreferrer" className="t-book">
                      {t.book}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
