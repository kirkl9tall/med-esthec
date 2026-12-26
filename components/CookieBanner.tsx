"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { onOpenCookieSettings, setConsent, useConsent, type Consent } from "@/lib/stored";
import s from "./CookieBanner.module.css";

// The banner blocks the page, so keyboard users must start inside it.
const focusOnOpen = (el: HTMLDivElement | null) => el?.focus({ preventScroll: true });

export default function CookieBanner() {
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
      <div className={s.banner} role="dialog" aria-label="Cookie-Einstellungen" tabIndex={-1} ref={focusOnOpen}
        onKeyDown={(e) => { if (e.key === "Escape") dismiss(); }}>
        <h2>Datenschutz & Cookies</h2>
        <p>
          Diese Website verwendet technisch notwendige Cookies für den Betrieb der Seite.
          Mit Klick auf «Akzeptieren» stimmen Sie der Verwendung zu.
          Weitere Informationen finden Sie in unserer{" "}
          <Link href="/privacy">Datenschutzerklärung</Link>.
        </p>
        <div className={s.actions}>
          <Button type="button" onClick={() => choose("accepted")}>Akzeptieren</Button>
          <Button type="button" variant="alt" onClick={() => choose("declined")}>Nur notwendige</Button>
        </div>
      </div>
    </>
  );
}
