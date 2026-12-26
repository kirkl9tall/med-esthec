"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { onOpenCookieSettings, setConsent, useConsent, useLang, type Consent } from "@/lib/stored";
import s from "./CookieBanner.module.css";

const TEXT = {
  de: {
    label: "Cookie-Einstellungen",
    title: "Datenschutz & Cookies",
    text: "Diese Website verwendet technisch notwendige Cookies für den Betrieb der Seite. Mit Ihrer Zustimmung verwenden wir zusätzlich Google Analytics, um die Nutzung der Website zu messen. Mit Klick auf «Akzeptieren» stimmen Sie der Verwendung von Google Analytics zu. Weitere Informationen finden Sie in unserer",
    privacy: "Datenschutzerklärung",
    accept: "Akzeptieren",
    decline: "Nur notwendige",
  },
  en: {
    label: "Cookie settings",
    title: "Privacy & cookies",
    text: "This website uses technically necessary cookies to run the site. With your consent, we also use Google Analytics to measure how the website is used. By clicking “Accept”, you agree to the use of Google Analytics. You can find more information in our",
    privacy: "privacy policy",
    accept: "Accept",
    decline: "Only necessary",
  },
};

// The banner blocks the page, so keyboard users must start inside it.
const focusOnOpen = (el: HTMLDivElement | null) => el?.focus({ preventScroll: true });

export default function CookieBanner() {
  const [lang] = useLang();
  const t = TEXT[lang];
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const opener = useRef<Element | null>(null);

  useEffect(() => onOpenCookieSettings(() => {
    opener.current = document.activeElement;
    setReopened(true);
  }), []);

  const close = () => {
    setReopened(false);
    if (opener.current instanceof HTMLElement) opener.current.focus();
  };
  const choose = (choice: Consent) => {
    setConsent(choice);
    close();
  };
  // Without a choice, only what is necessary is allowed. An earlier choice stays as it is.
  const dismiss = () => (consent ? close() : choose("declined"));

  if (consent && !reopened) return null;

  return (
    <>
      <div className={s.overlay} onClick={dismiss} />
      <div className={s.banner} role="dialog" aria-label={t.label} tabIndex={-1} ref={focusOnOpen}
        onKeyDown={(e) => { if (e.key === "Escape") dismiss(); }}>
        <h2>{t.title}</h2>
        <p>
          {t.text} <Link href="/privacy">{t.privacy}</Link>.
        </p>
        <div className={s.actions}>
          <Button type="button" onClick={() => choose("accepted")}>{t.accept}</Button>
          <Button type="button" onClick={() => choose("declined")}>{t.decline}</Button>
        </div>
      </div>
    </>
  );
}
