"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function NotFound() {
  const [lang, setLang] = useState<Lang>("de");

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
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --beige:#f5f0e8; --rose:#e8c4b8; --rosedark:#b87060;
          --sage:#4a5e4a; --sage2:#3a4e3a; --cream:#faf8f4;
          --text:#444; --muted:#888; --border:#ddd6cc;
        }
        body { font-family: var(--font-dm-sans), sans-serif; color: var(--text); background: var(--cream); font-weight: 300; }
        .not-found-wrap {
          min-height: 70vh; display: flex; align-items: center;
          justify-content: center; padding: 80px 40px;
          background: var(--beige);
        }
        .not-found-inner { max-width: 640px; text-align: center; }
        .not-found-num {
          font-family: var(--font-dm-serif), serif;
          font-size: clamp(120px, 20vw, 200px);
          color: var(--rose); line-height: 1;
          margin-bottom: 8px; display: block;
        }
        .not-found-title {
          font-family: var(--font-dm-serif), serif;
          font-size: clamp(32px, 5vw, 52px);
          color: var(--sage2); line-height: 1.1;
          white-space: pre-line; margin-bottom: 24px;
        }
        .not-found-text {
          font-size: 15px; color: var(--muted);
          line-height: 1.8; margin-bottom: 48px;
          max-width: 480px; margin-left: auto; margin-right: auto;
        }
        .not-found-links {
          display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
        }
        .btn-primary {
          padding: 14px 32px; background: var(--sage); color: white;
          text-decoration: none; font-size: 12px; letter-spacing: 0.12em;
          text-transform: uppercase; border-radius: 2px; font-weight: 500;
          transition: background 0.2s; display: inline-block;
        }
        .btn-primary:hover { background: var(--rosedark); }
        .btn-outline {
          padding: 14px 32px; border: 1.5px solid var(--sage); color: var(--sage);
          text-decoration: none; font-size: 12px; letter-spacing: 0.12em;
          text-transform: uppercase; border-radius: 2px; display: inline-block;
          transition: all 0.2s;
        }
        .btn-outline:hover { background: var(--sage); color: white; }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <div className="not-found-wrap">
        <div className="not-found-inner">
          <span className="not-found-num">404</span>
          <h1 className="not-found-title">{t.title}</h1>
          <p className="not-found-text">{t.text}</p>
          <div className="not-found-links">
            <Link href="/" className="btn-primary">{t.home}</Link>
            <Link href="/behandlungen" className="btn-outline">{t.treatments}</Link>
            <Link href="/kontakt" className="btn-outline">{t.contact}</Link>
          </div>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}


