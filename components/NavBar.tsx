"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export type Lang = "de" | "en";

interface NavBarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

/* Foglia SVG decorativa — semi-trasparente su dark green */
function LeafDeco({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 120 180" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", pointerEvents: "none", ...style }}>
      <path d="M60 170 C58 130 50 90 42 52" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 52 C20 32 3 28 0 10 C16 8 40 26 42 52Z" fill="rgba(255,255,255,0.05)" />
      <path d="M42 52 C64 30 86 26 90 8 C74 6 50 24 42 52Z" fill="rgba(255,255,255,0.06)" />
      <path d="M48 82 C28 67 10 65 4 49 C18 47 42 62 48 82Z" fill="rgba(255,255,255,0.04)" />
      <path d="M48 82 C68 65 88 63 94 47 C80 45 56 60 48 82Z" fill="rgba(255,255,255,0.04)" />
      <path d="M52 110 C36 98 20 96 14 82 C26 80 48 92 52 110Z" fill="rgba(255,255,255,0.03)" />
      <path d="M52 110 C68 96 84 94 90 80 C78 78 56 90 52 110Z" fill="rgba(255,255,255,0.03)" />
    </svg>
  );
}

export default function NavBar({ lang, setLang }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const navItems = {
    de: [
      { label: "Startseite", href: "/" },
      { label: "Behandlungen", href: "/behandlungen" },
      { label: "Über uns", href: "/ueber-uns" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Kontakt", href: "/kontakt" },
    ],
    en: [
      { label: "Home", href: "/" },
      { label: "Treatments", href: "/behandlungen" },
      { label: "About us", href: "/ueber-uns" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/kontakt" },
    ],
  }[lang];

  const bookLabel = lang === "de" ? "Termin buchen" : "Book appointment";
  const hours = lang === "de"
    ? "Mi. + Fr. 14–18 Uhr  |  Sa. 10–13 & 14–18 Uhr"
    : "Wed. + Fri. 2–6 PM  |  Sat. 10–1 & 2–6 PM";

  return (
    <>
      <style>{`
        .nav-topbar {
          background: #1e2d1e; color: rgba(255,255,255,0.7);
          font-size: 12px; letter-spacing: 0.06em; padding: 9px 48px;
          display: flex; justify-content: space-between; align-items: center;
        }
        .nav-topbar-hours { display: inline; }
        .nav-topbar a { color: rgba(255,255,255,0.8); text-decoration: none; transition: color 0.2s; }
        .nav-topbar a:hover { color: var(--rosedark); }
        .nav-topbar-right { display: flex; align-items: center; gap: 20px; }

        .nav-main {
          position: sticky; top: 0; z-index: 200;
          background: #1e2d1e;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          box-shadow: ${scrolled ? "0 4px 32px rgba(0,0,0,0.3)" : "none"};
          transition: box-shadow 0.3s; overflow: hidden;
        }
        .nav-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 48px;
          height: 76px; display: flex; align-items: center; justify-content: space-between;
          position: relative; z-index: 1;
        }
        .nav-logo-link { display: flex; align-items: center; gap: 10px; text-decoration: none; }
        .nav-logo-img { width: 90px; height: 58px; display: block; }
        .nav-logo-text {
          font-family: var(--font-cormorant), Georgia, serif;
          font-size: 34px; font-style: italic; font-weight: 300;
          color: white; letter-spacing: 0.06em;
        }
        .nav-logo-em { font-style: italic; color: var(--rosedark); font-weight: 400; }

        .nav-desktop { display: flex; gap: 32px; list-style: none; align-items: center; }
        .nav-item-wrap { position: relative; }
        .nav-dropdown {
          position: absolute; top: 100%; left: 0;
          background: #1e2d1e; padding: 8px 0; min-width: 180px;
          border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
          opacity: 0; visibility: hidden; transform: translateY(10px);
          transition: all 0.2s; box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .nav-item-wrap:hover .nav-dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
        .nav-dropdown-link {
          display: block; padding: 10px 20px; color: rgba(255,255,255,0.8);
          text-decoration: none; font-size: 12px; letter-spacing: 0.08em;
          transition: color 0.2s, background 0.2s;
        }
        .nav-dropdown-link:hover { color: var(--rosedark); background: rgba(255,255,255,0.05); }

        .nav-link {
          text-decoration: none; font-size: 12px; letter-spacing: 0.08em;
          color: rgba(255,255,255,0.8); font-weight: 300;
          border-bottom: 1px solid transparent; padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
          display: inline-block;
        }
        .nav-link:hover { color: white; }
        .nav-link.active { color: white; border-bottom-color: var(--rosedark); }

        .nav-actions { display: flex; align-items: center; gap: 12px; }
        .nav-lang-btn {
          padding: 6px 14px; font-size: 11px; letter-spacing: 0.1em;
          border: 1px solid rgba(255,255,255,0.3); border-radius: 2px; cursor: pointer;
          font-family: inherit; background: transparent; color: rgba(255,255,255,0.7);
          transition: all 0.2s;
        }
        .nav-lang-btn:hover { border-color: rgba(255,255,255,0.35); color: white; }
        .nav-lang-btn.active { background: rgba(255,255,255,0.1); color: white; border-color: rgba(255,255,255,0.3); }
        .nav-book-btn {
          padding: 10px 24px; background: #9f5344; color: white;
          text-decoration: none; font-size: 11px; letter-spacing: 0.12em;
          text-transform: uppercase; border-radius: 2px; font-weight: 500;
          transition: background 0.2s;
        }
        .nav-book-btn:hover { background: #8a483a; }

        .nav-hamburger {
          display: none; background: none; border: none; cursor: pointer;
          flex-direction: column; gap: 5px; padding: 8px;
        }
        .nav-hamburger span { display: block; height: 2px; background: rgba(255,255,255,0.8); }
        .nav-mob-book { display: none !important; }

        @media (max-width: 900px) {
          .nav-topbar { padding: 8px 20px !important; }
          .nav-topbar-hours { display: none !important; }
          .nav-desktop { display: none !important; }
          .nav-actions { display: none !important; }
          .nav-hamburger { display: flex !important; }
          .nav-inner { padding: 0 16px !important; }
          .nav-logo-text { font-size: 24px !important; }
          .nav-logo-img { width: 52px !important; height: 34px !important; }
          .nav-mob-book {
            display: inline-flex !important; align-items: center;
            padding: 9px 16px; background: #9f5344; color: white;
            text-decoration: none; font-size: 11px; letter-spacing: 0.1em;
            text-transform: uppercase; border-radius: 2px; font-weight: 500;
            white-space: nowrap;
          }
        }
        @media (max-width: 380px) {
          .nav-mob-book { display: none !important; }
        }

        /* MOBILE MENU */
        .nav-mobile-menu { display: none; }
        .nav-mobile-menu.open {
          display: flex; flex-direction: column;
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: #1e2d1e; z-index: 300;
          padding: 28px 28px 40px; overflow-y: auto;
        }
        .mob-close {
          align-self: flex-end; background: none; border: none;
          font-size: 26px; cursor: pointer; color: rgba(255,255,255,0.7); margin-bottom: 20px;
        }
        .mob-logo-link { display: flex; align-items: center; gap: 10px; text-decoration: none; margin-bottom: 28px; }
        .mob-logo-text {
          font-family: var(--font-cormorant), Georgia, serif;
          font-size: 26px; font-style: italic; font-weight: 300; color: white;
        }
        .mob-item {
          font-family: var(--font-cormorant), Georgia, serif;
          font-size: 30px; font-style: italic; font-weight: 300;
          color: rgba(255,255,255,0.8); text-decoration: none;
          padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.07);
          display: block; transition: color 0.2s;
        }
        .mob-item.active, .mob-item:hover { color: var(--rosedark); }
        .mob-subitem {
          display: block; padding: 12px 0 12px 24px; color: var(--rosedark);
          font-family: var(--font-cormorant), Georgia, serif; font-size: 22px;
          font-style: italic; text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .mob-bottom { margin-top: auto; padding-top: 32px; display: flex; flex-direction: column; gap: 12px; }
        .mob-book {
          display: block; text-align: center; padding: 16px;
          background: #9f5344; color: white; text-decoration: none;
          font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 2px; font-weight: 500;
        }
        .mob-langs { display: flex; gap: 8px; justify-content: center; }
        .mob-lang-btn {
          padding: 8px 24px; font-size: 12px; letter-spacing: 0.1em;
          border: 1px solid rgba(255,255,255,0.3); border-radius: 2px; cursor: pointer;
          font-family: inherit; background: transparent; color: rgba(255,255,255,0.7);
          transition: all 0.2s;
        }
        .mob-lang-btn.active { background: rgba(255,255,255,0.1); color: white; }
      `}</style>

      {/* HEADER */}
      <header role="banner">
        {/* TOPBAR */}
        <div className="nav-topbar">
          <span className="nav-topbar-hours">{hours}</span>
          <div className="nav-topbar-right">
            <a href="mailto:info@med-esthec.ch">✉ info@med-esthec.ch</a>
            <a
              href="tel:0442440990"
              style={{ color: "var(--rosedark)" }}
              onClick={() => {
                if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                  (window as any).gtag("event", "click_phone_call");
                }
              }}
            >
              ☎ 044 244 09 90
            </a>
          </div>
        </div>

        {/* MAIN NAV con foglie decorative */}
        <nav className="nav-main" aria-label="Hauptnavigation">
        <LeafDeco style={{ right: -15, top: -25, width: 90, height: 140, transform: "rotate(15deg)" }} />
        <LeafDeco style={{ left: -5, bottom: -35, width: 70, height: 110, transform: "rotate(-25deg) scaleX(-1)" }} />

        <div className="nav-inner">
          <Link href="/" className="nav-logo-link">
            <Image className="nav-logo-img" src="/medesthec-logo.png" alt="MedEsthec Logo" width={90} height={58} priority />
            <span className="nav-logo-text">
              Med<span className="nav-logo-em">Esthec</span>
            </span>
          </Link>

          <ul className="nav-desktop">
            {navItems.map(item => (
              <li key={item.href} className="nav-item-wrap">
                <Link href={item.href} className={`nav-link${pathname === item.href ? " active" : ""}`}>
                  {item.label}
                </Link>
                {item.href === "/behandlungen" && (
                  <div className="nav-dropdown">
                    <Link href="/behandlungen/botox" className="nav-dropdown-link">
                      {lang === "de" ? "Faltenbehandlung (Botulinum)" : "Wrinkle Smoothing (Botulinum)"}
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            {(["de", "en"] as Lang[]).map(l => (
              <button key={l} onClick={() => setLang(l)} className={`nav-lang-btn${lang === l ? " active" : ""}`}>
                {l.toUpperCase()}
              </button>
            ))}
            <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
              target="_blank" rel="noopener noreferrer" className="nav-book-btn"
              onClick={() => {
                if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                  (window as any).gtag("event", "book_appointment");
                }
              }}>
              {bookLabel}
            </a>
          </div>

          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
            target="_blank" rel="noopener noreferrer" className="nav-mob-book"
            onClick={() => {
              if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                (window as any).gtag("event", "book_appointment");
              }
            }}>
            {bookLabel}
          </a>
          <button aria-label="Toggle menu" className="nav-hamburger" onClick={() => setMenuOpen(true)}>
            <span style={{ width: 24 }} />
            <span style={{ width: 24 }} />
            <span style={{ width: 16 }} />
          </button>
        </div>
      </nav>
      </header>

      {/* Mobile menu */}
      <div className={`nav-mobile-menu${menuOpen ? " open" : ""}`}>
        <button aria-label="Close menu" className="mob-close" onClick={() => setMenuOpen(false)}>✕</button>
        <Link href="/" className="mob-logo-link">
          <Image src="/medesthec-logo.png" alt="MedEsthec" width={52} height={34} priority style={{ width: 52, height: 34 }} />
          <span className="mob-logo-text">Med<span style={{ color: "var(--rosedark)" }}>Esthec</span></span>
        </Link>
        {navItems.map(item => (
          <div key={item.href}>
            <Link href={item.href}
              className={`mob-item${pathname === item.href ? " active" : ""}`}>
              {item.label}
            </Link>
            {item.href === "/behandlungen" && (
              <Link href="/behandlungen/botox" className="mob-subitem">
                ↳ {lang === "de" ? "Faltenbehandlung (Botulinum)" : "Wrinkle Smoothing (Botulinum)"}
              </Link>
            )}
          </div>
        ))}
        <div className="mob-bottom">
          <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
            target="_blank" rel="noopener noreferrer" className="mob-book"
            onClick={() => {
              if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
                (window as any).gtag("event", "book_appointment");
              }
            }}>
            {bookLabel}
          </a>
          <div className="mob-langs">
            {(["de", "en"] as Lang[]).map(l => (
              <button key={l} onClick={() => { setLang(l); setMenuOpen(false); }}
                className={`mob-lang-btn${lang === l ? " active" : ""}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
