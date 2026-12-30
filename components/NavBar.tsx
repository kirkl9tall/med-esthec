"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BookingButton, PhoneLink, Wrap } from "@/components/ui";
import { useHasArticles } from "@/components/RatgeberProvider";
import { EMAIL, type Lang } from "@/lib/site";
import s from "./NavBar.module.css";

export type { Lang };

const TEXT = {
  de: {
    skip: "Zum Inhalt",
    hours: "Mi und Fr 14–18 Uhr, Sa 10–13 und 14–18 Uhr",
    home: "MedEsthec Startseite",
    nav: "Hauptnavigation",
    lang: "Sprache",
    menu: "Menü",
    close: "Schliessen",
    book: "Termin online buchen",
    items: [
      { label: "Behandlungen", href: "/behandlungen" },
      { label: "Über uns", href: "/ueber-uns" },
      { label: "Ablauf", href: "/#ablauf" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Ratgeber", href: "/ratgeber" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  en: {
    skip: "Skip to content",
    hours: "Wed and Fri 2–6 pm, Sat 10 am–1 pm and 2–6 pm",
    home: "MedEsthec home page",
    nav: "Main navigation",
    lang: "Language",
    menu: "Menu",
    close: "Close",
    book: "Book online",
    items: [
      { label: "Treatments", href: "/behandlungen" },
      { label: "About us", href: "/ueber-uns" },
      { label: "Your visit", href: "/#ablauf" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Guide", href: "/ratgeber" },
      { label: "Contact", href: "/kontakt" },
    ],
  },
};

const LANGS: { code: Lang; name: string }[] = [
  { code: "de", name: "Deutsch" },
  { code: "en", name: "English" },
];

export default function NavBar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const t = TEXT[lang];
  const hasArticles = useHasArticles();
  const items = t.items.filter((item) => hasArticles || item.href !== "/ratgeber");

  // Screen readers need the language of the text that is shown.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a className={s.skip} href="#inhalt">{t.skip}</a>
      <div className={s.top}>
        <Wrap>
          <span>{t.hours}</span>
          <span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <PhoneLink />
          </span>
        </Wrap>
      </div>

      <header className={s.header}
        onBlur={(e) => {
          // Tabbing out of the open menu closes it, so it never hides the focused element.
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}>
        <Wrap>
          <Link href="/" className={s.logo} aria-label={t.home} onClick={() => setOpen(false)}>
            <Image src="/medesthec-logo.png" alt="" width={70} height={45} loading="eager" />
            <span translate="no">MedEsthec</span>
          </Link>

          <button ref={menuBtn} type="button" className={s.menuBtn} aria-expanded={open} aria-controls="hauptmenue"
            onClick={() => setOpen(!open)}>
            {open ? t.close : t.menu}
          </button>

          <nav id="hauptmenue" className={`${s.nav}${open ? ` ${s.open}` : ""}`} aria-label={t.nav}>
            {items.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className={s.lang} role="group" aria-label={t.lang}>
              {LANGS.map(({ code, name }) => (
                <button key={code} type="button" lang={code} aria-label={`${code.toUpperCase()}, ${name}`}
                  aria-pressed={lang === code} onClick={() => setLang(code)}>
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </nav>

          <BookingButton small className={s.book}>{t.book}</BookingButton>
        </Wrap>
      </header>
      <div id="inhalt" tabIndex={-1} />
    </>
  );
}
