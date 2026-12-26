"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import s from "./CookieBanner.module.css";

// The banner blocks the page, so keyboard users must start inside it.
const focusOnOpen = (el: HTMLDivElement | null) => el?.focus({ preventScroll: true });

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <>
      <div className={s.overlay} onClick={decline} />
      <div className={s.banner} role="dialog" aria-label="Cookie-Einstellungen" tabIndex={-1} ref={focusOnOpen}>
        <h2>Datenschutz & Cookies</h2>
        <p>
          Diese Website verwendet technisch notwendige Cookies für den Betrieb der Seite.
          Mit Klick auf «Akzeptieren» stimmen Sie der Verwendung zu.
          Weitere Informationen finden Sie in unserer{" "}
          <Link href="/privacy">Datenschutzerklärung</Link>.
        </p>
        <div className={s.actions}>
          <Button type="button" onClick={accept}>Akzeptieren</Button>
          <Button type="button" variant="alt" onClick={decline}>Nur notwendige</Button>
        </div>
      </div>
    </>
  );
}
