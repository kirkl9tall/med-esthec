"use client";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { ButtonLink, Wrap } from "@/components/ui";
import { useLang } from "@/lib/stored";
import s from "@/components/page/page.module.css";

export default function NotFound() {
  const [lang, setLang] = useLang();

  const t = {
    de: {
      code: "404",
      title: "Seite nicht\ngefunden",
      text: "Die gesuchte Seite existiert leider nicht. Vielleicht finden Sie was Sie suchen über die Navigation.",
      home: "Zur Startseite",
      treatments: "Behandlungen entdecken",
      contact: "Kontakt aufnehmen",
    },
    en: {
      code: "404",
      title: "Page not\nfound",
      text: "The page you are looking for does not exist. Perhaps you'll find what you need through the navigation.",
      home: "Go to homepage",
      treatments: "Explore treatments",
      contact: "Get in touch",
    },
  }[lang];

  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main className={s.notFound}>
        <Wrap>
          <p className={s.code}>{t.code}</p>
          <h1>{t.title}</h1>
          <p>{t.text}</p>
          <div className={s.actions}>
            <ButtonLink href="/">{t.home}</ButtonLink>
            <ButtonLink href="/behandlungen" variant="alt">{t.treatments}</ButtonLink>
            <ButtonLink href="/kontakt" variant="alt">{t.contact}</ButtonLink>
          </div>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
