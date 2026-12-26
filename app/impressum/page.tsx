"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/page";
import { PhoneLink, Wrap } from "@/components/ui";
import type { Lang } from "@/lib/site";
import s from "@/components/page/page.module.css";

export default function ImpressumPage() {
  const [lang, setLang] = useState<Lang>("de");

  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main>
        <PageHero tag={lang === "de" ? "Rechtliche Informationen" : "Legal Information"} title={lang === "de" ? "Impressum" : "Legal Notice"} />
        <Wrap className={`${s.section} ${s.narrow}`}>
          <section className={s.block}>
            <h2>{lang === "de" ? "Betreiber dieser Website" : "Website Operator"}</h2>
            <address>
              <strong>MedEsthec — Praxis für Ästhetische Medizin</strong><br />
              Dipl. Arzt Awad Abuawad<br />
              {lang === "de" ? "Hauptstandort: Seefeldstrasse 187, 8008 Zürich" : "Main Clinic: Seefeldstrasse 187, 8008 Zürich"}<br />
              {lang === "de" ? "Zweitstandort (Sprechstunden nach Vereinbarung): Badenerstrasse 621, 8048 Zürich" : "Branch (Consultations by appointment): Badenerstrasse 621, 8048 Zürich"}<br />
              Schweiz
            </address>
          </section>

          <section className={s.block}>
            <h2>{lang === "de" ? "Kontakt" : "Contact"}</h2>
            <p>Telefon: <PhoneLink /></p>
            <p>E-Mail: <a href="mailto:info@med-esthec.ch">info@med-esthec.ch</a></p>
            <p>Website: <a href="https://www.med-esthec.ch">www.med-esthec.ch</a></p>
          </section>

          <section className={s.block}>
            <h2>{lang === "de" ? "Berufsbezeichnung & Zulassung" : "Professional Title & Licence"}</h2>
            <p>{lang === "de"
              ? "Dipl. Arzt Awad Abuawad ist approbierter Arzt (Praktischer Arzt) mit Berufsausübungsbewilligung im Kanton Zürich, Schweiz."
              : "Dipl. Arzt Awad Abuawad is a licensed physician (General Practitioner) with a licence to practise medicine in the Canton of Zurich, Switzerland."}</p>
            <p>{lang === "de" ? "Zuständige Aufsichtsbehörde:" : "Competent supervisory authority:"}<br />
              Gesundheitsdirektion Kanton Zürich<br />
              Stampfenbachstrasse 30, 8090 Zürich
            </p>
            <div className={s.legalNote}>
              <p>
                {lang === "de" ? "Offizielle Qualitätsstandards & Zertifizierungen:" : "Official Quality Standards & Licenses:"}
              </p>
              <p>
                <Link href="/qualitaet-zertifizierung">
                  {lang === "de" ? "Qualität, Bewilligungen & Zertifizierung ansehen →" : "View Quality, Licenses & Certification →"}
                </Link>
              </p>
            </div>
          </section>

          <section className={s.block}>
            <h2>{lang === "de" ? "Mehrwertsteuer" : "VAT Status"}</h2>
            <p>{lang === "de"
              ? "Ärztliche Heilbehandlungen sind gemäss Art. 21 Abs. 2 Ziff. 2 MWSTG von der Mehrwertsteuer befreit."
              : "Medical therapeutic treatments are exempt from VAT pursuant to Art. 21 para. 2 no. 2 of the Swiss VAT Act (MWSTG)."}</p>
          </section>

          <section className={s.block}>
            <h2>{lang === "de" ? "Haftungsausschluss" : "Disclaimer"}</h2>
            <p>{lang === "de"
              ? "Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr. Die medizinischen Informationen auf dieser Website dienen nur zu allgemeinen Informationszwecken und ersetzen keine ärztliche Beratung."
              : "The content of this website has been compiled with the utmost care. However, we cannot guarantee the accuracy, completeness or topicality of the content. The medical information on this website is for general informational purposes only and does not replace medical advice."}</p>
          </section>

          <section className={s.block}>
            <h2>{lang === "de" ? "Urheberrecht" : "Copyright"}</h2>
            <p>{lang === "de"
              ? "Die auf dieser Website veröffentlichten Inhalte und Werke unterliegen dem Schweizer Urheberrecht. Jede vom Urheberrecht nicht zugelassene Verwertung bedarf der schriftlichen Zustimmung des jeweiligen Autors oder Erstellers."
              : "The content and works published on this website are governed by Swiss copyright law. Any use not permitted by copyright law requires the written consent of the respective author or creator."}</p>
          </section>

          <p className={s.links}>
            <Link href="/qualitaet-zertifizierung">{lang === "de" ? "→ Qualität, Bewilligungen & Zertifizierung" : "→ Quality, Licenses & Certification"}</Link>
            <Link href="/privacy">{lang === "de" ? "→ Datenschutzerklärung" : "→ Privacy Policy"}</Link>
          </p>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
