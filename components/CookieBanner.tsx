"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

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
      <style>{`
        .cookie-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.35);
          z-index: 999; backdrop-filter: blur(2px);
        }
        .cookie-banner {
          position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%);
          z-index: 1000; background: white; border-radius: 4px;
          box-shadow: 0 16px 64px rgba(0,0,0,0.18);
          padding: 36px 40px; max-width: 620px; width: calc(100% - 48px);
          display: flex; flex-direction: column; gap: 20px;
        }
        .cookie-top { display: flex; align-items: flex-start; gap: 16px; }
        .cookie-icon { font-size: 28px; flex-shrink: 0; margin-top: 2px; }
        .cookie-title {
          font-family: 'DM Serif Display', serif; font-size: 20px;
          color: #3a4e3a; margin-bottom: 8px;
        }
        .cookie-text { font-size: 13px; color: #666; line-height: 1.7; }
        .cookie-text a { color: #9f5344; text-decoration: none; }
        .cookie-text a:hover { text-decoration: underline; }
        .cookie-btns { display: flex; gap: 12px; flex-wrap: wrap; }
        .cookie-accept {
          padding: 12px 28px; background: #4a5e4a; color: white;
          border: none; border-radius: 2px; font-size: 12px;
          letter-spacing: 0.12em; text-transform: uppercase;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          font-weight: 500; transition: background 0.2s;
        }
        .cookie-accept:hover { background: #b87060; }
        .cookie-decline {
          padding: 12px 28px; background: none; color: #888;
          border: 1px solid #ddd6cc; border-radius: 2px; font-size: 12px;
          letter-spacing: 0.12em; text-transform: uppercase;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .cookie-decline:hover { border-color: #888; color: #444; }
        @media (max-width: 600px) {
          .cookie-banner { padding: 24px; bottom: 16px; }
          .cookie-btns { flex-direction: column; }
          .cookie-accept, .cookie-decline { width: 100%; text-align: center; }
        }
      `}</style>

      <div className="cookie-overlay" onClick={decline} />
      <div className="cookie-banner" role="dialog" aria-label="Cookie-Einstellungen">
        <div className="cookie-top">
          <div className="cookie-icon">🍪</div>
          <div>
            <div className="cookie-title">Datenschutz & Cookies</div>
            <p className="cookie-text">
              Diese Website verwendet technisch notwendige Cookies für den Betrieb der Seite.
              Mit Klick auf «Akzeptieren» stimmen Sie der Verwendung zu.
              Weitere Informationen finden Sie in unserer{" "}
              <Link href="/privacy">Datenschutzerklärung</Link>.
            </p>
          </div>
        </div>
        <div className="cookie-btns">
          <button className="cookie-accept" onClick={accept}>
            Akzeptieren
          </button>
          <button className="cookie-decline" onClick={decline}>
            Nur notwendige
          </button>
        </div>
      </div>
    </>
  );
}
