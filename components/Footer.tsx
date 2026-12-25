import Link from "next/link";
import { Lang } from "./NavBar";

export default function Footer({ lang }: { lang: Lang }) {
  const t = {
    de: {
      tagline: "Ästhetische Medizin in Zürich",
      copy: "© 2026 MedEsthec Zürich. Alle Rechte vorbehalten.",
      nav: [
        { label: "Startseite",   href: "/" },
        { label: "Behandlungen", href: "/behandlungen" },
        { label: "Über uns",     href: "/ueber-uns" },
        { label: "Team",         href: "/team" },
        { label: "FAQ",          href: "/faq" },
        { label: "Kontakt",      href: "/kontakt" },
      ],
      legalLinks: [
        { label: "Qualität & Zertifizierung ✓", href: "/qualitaet-zertifizierung" },
        { label: "Impressum",   href: "/impressum" },
        { label: "Datenschutz", href: "/privacy" },
      ],
    },
    en: {
      tagline: "Aesthetic Medicine in Zurich",
      copy: "© 2026 MedEsthec Zurich. All rights reserved.",
      nav: [
        { label: "Home",       href: "/" },
        { label: "Treatments", href: "/behandlungen" },
        { label: "About us",   href: "/ueber-uns" },
        { label: "Team",       href: "/team" },
        { label: "FAQ",        href: "/faq" },
        { label: "Contact",    href: "/kontakt" },
      ],
      legalLinks: [
        { label: "Quality & Certification ✓", href: "/qualitaet-zertifizierung" },
        { label: "Legal Notice",   href: "/impressum" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
  }[lang];

  return (
    <>
      <style>{`
        .footer-root {
          background: #1e2d1e;
          padding: 80px 80px 36px;
          position: relative;
          overflow: hidden;
        }
        /* Foglie decorative SVG — angoli del footer */
        .footer-leaf {
          position: absolute;
          pointer-events: none;
        }
        .footer-inner {
          max-width: 900px; margin: 0 auto;
          position: relative; z-index: 1; text-align: center;
        }
        .footer-logo {
          font-family: var(--font-cormorant), Georgia, serif;
          font-size: 42px; font-style: italic; font-weight: 300;
          color: white; letter-spacing: 0.06em;
          margin-bottom: 10px; display: block; text-decoration: none;
        }
        .footer-logo-em { font-style: italic; color: var(--rosedark); font-weight: 400; }
        .footer-tagline {
          font-size: 12px; color: rgba(255,255,255,0.65);
          letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 52px;
        }
        .footer-nav {
          display: flex; flex-wrap: wrap; justify-content: center;
          margin-bottom: 48px;
        }
        .footer-nav a {
          font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(255,255,255,0.7); text-decoration: none;
          padding: 6px 20px; transition: color 0.2s;
          border-right: 1px solid rgba(255,255,255,0.1);
        }
        .footer-nav a:last-child { border-right: none; }
        .footer-nav a:hover { color: var(--rosedark); }
        .footer-socials {
          display: flex; justify-content: center; gap: 16px; margin-bottom: 52px;
        }
        .footer-social {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.18);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.7); text-decoration: none;
          transition: all 0.2s;
        }
        .footer-social:hover {
          border-color: var(--rosedark); color: var(--rosedark);
          background: rgba(232,196,184,0.08);
        }
        .footer-divider {
          border: none; border-top: 1px solid rgba(255,255,255,0.07); margin-bottom: 28px;
        }
        .footer-bottom {
          display: flex; justify-content: center; align-items: center;
          gap: 16px; flex-wrap: wrap;
        }
        .footer-bottom span { font-size: 12px; color: rgba(255,255,255,0.7); letter-spacing: 0.04em; }
        .footer-bottom a {
          font-size: 12px; color: rgba(255,255,255,0.7); text-decoration: none; transition: color 0.2s;
        }
        .footer-bottom a:hover { color: rgba(255,255,255,0.5); }
        .footer-dot { color: rgba(255,255,255,0.12); }

        @media (max-width: 900px) {
          .footer-root { padding: 60px 28px 28px; }
          .footer-logo { font-size: 32px; }
          .footer-nav a { padding: 6px 12px; font-size: 10px; }
        }
        @media (max-width: 600px) {
          .footer-root { padding: 48px 20px 24px; }
          .footer-nav a { border-right: none; padding: 6px 10px; }
          .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
        }
      `}</style>

      <footer className="footer-root">

        {/* Foglie decorative agli angoli */}
        {/* Angolo in basso a sinistra */}
        <svg className="footer-leaf" viewBox="0 0 200 300" fill="none"
          style={{ left: -20, bottom: -20, width: 200, height: 300, transform: "rotate(-15deg)" }}>
          <path d="M100 280 C96 220 82 155 68 95" stroke="rgba(255,255,255,0.06)" strokeWidth="2" strokeLinecap="round"/>
          <path d="M68 95 C35 60 5 52 0 22 C28 18 65 48 68 95Z" fill="rgba(255,255,255,0.05)"/>
          <path d="M68 95 C102 58 132 50 138 20 C110 16 73 46 68 95Z" fill="rgba(255,255,255,0.055)"/>
          <path d="M76 145 C45 118 18 114 8 86 C32 82 68 104 76 145Z" fill="rgba(255,255,255,0.04)"/>
          <path d="M76 145 C108 116 136 112 148 84 C124 80 88 102 76 145Z" fill="rgba(255,255,255,0.04)"/>
          <path d="M82 190 C56 168 32 166 20 142 C40 138 72 156 82 190Z" fill="rgba(255,255,255,0.03)"/>
          <path d="M82 190 C108 166 132 164 146 140 C126 136 94 154 82 190Z" fill="rgba(255,255,255,0.03)"/>
        </svg>

        {/* Angolo in alto a destra */}
        <svg className="footer-leaf" viewBox="0 0 180 260" fill="none"
          style={{ right: -10, top: -10, width: 180, height: 260, transform: "rotate(20deg) scaleX(-1)" }}>
          <path d="M90 250 C87 195 76 138 62 82" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M62 82 C34 52 8 46 2 18 C24 14 56 42 62 82Z" fill="rgba(255,255,255,0.045)"/>
          <path d="M62 82 C92 50 120 44 127 16 C105 12 72 40 62 82Z" fill="rgba(255,255,255,0.05)"/>
          <path d="M70 125 C44 104 20 100 10 76 C30 72 62 90 70 125Z" fill="rgba(255,255,255,0.035)"/>
          <path d="M70 125 C96 102 122 98 133 74 C113 70 80 88 70 125Z" fill="rgba(255,255,255,0.035)"/>
          <path d="M76 168 C54 150 32 148 20 126 C38 122 66 138 76 168Z" fill="rgba(255,255,255,0.025)"/>
        </svg>

        <div className="footer-inner">
          <Link href="/" className="footer-logo">
            Med<span className="footer-logo-em">Esthec</span>
          </Link>
          <p className="footer-tagline">{t.tagline}</p>

          <nav className="footer-nav">
            {t.nav.map(item => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>

          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="footer-social" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              className="footer-social" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://www.google.com/maps/search/Seefeldstrasse+187+Zürich"
              target="_blank" rel="noopener noreferrer"
              className="footer-social" aria-label="Google Maps">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </a>
          </div>

          <div style={{ marginBottom: 30 }}>
            <p style={{
              fontSize: 11,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--rosedark)',
              marginBottom: 14,
              fontWeight: 600
            }}>
              {lang === 'de' ? 'Standorte & Schwerpunkte' : 'Locations & Focus Treatments'}
            </p>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px 18px',
              fontSize: 13,
              color: 'rgba(255,255,255,0.85)'
            }}>
              <Link href="/botox-zuerich-seefeld" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Botox Zürich Seefeld' : 'Botox Zurich Seefeld'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/hyaluron-zuerich-seefeld" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Hyaluron Zürich Seefeld' : 'Hyaluron Zurich Seefeld'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/endolifting-zuerich-seefeld" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Endolifting Seefeld' : 'Endolifting Seefeld'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/botox-zuerich-altstetten" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Botox Zürich Altstetten' : 'Botox Zurich Altstetten'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/hyaluron-zuerich-altstetten" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Hyaluron Altstetten' : 'Hyaluron Altstetten'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/lippen-aufspritzen-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Lippen aufspritzen' : 'Lip Fillers'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/fett-weg-spritze-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Fett-weg-Spritze' : 'Fat Dissolving'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/faltenbehandlung-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Faltenbehandlung' : 'Wrinkle Treatment'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/mesotherapie-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Mesotherapie Zürich' : 'Mesotherapy Zurich'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/prp-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'PRP Zürich' : 'PRP Zurich'}
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <Link href="/lipolyse-zuerich" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                {lang === 'de' ? 'Lipolyse Zürich' : 'Lipolysis Zurich'}
              </Link>
            </div>
          </div>

          <div style={{ marginBottom: 40 }}>
            <p style={{
              fontSize: 11,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--rosedark)',
              marginBottom: 16,
              fontWeight: 600
            }}>
              {lang === 'de' ? 'Jerumed Medizinisches Netzwerk' : 'Jerumed Medical Network'}
            </p>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px 18px',
              fontSize: 12,
              color: 'rgba(255,255,255,0.7)'
            }}>
              <a href="https://praxis-seefeld.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Hausarztpraxis am Seefeld</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <a href="https://hausarztpraxis-duebendorf.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Hausarztpraxis Dübendorf</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <a href="https://praxis-altstetten.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Hausarztpraxis Altstetten</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <a href="https://hausarztpraxis-winterthur.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Hausarztpraxis Winterthur</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <a href="https://praxen-jerumed.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Praxen Jerumed</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <a href="https://spitex-jerumed.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Spitex Jerumed</a>
            </div>
          </div>

          <hr className="footer-divider" />

          <div className="footer-bottom">
            <span>{t.copy}</span>
            <span className="footer-dot">·</span>
            {t.legalLinks.map((item, i) => (
              <span key={item.href} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Link href={item.href}>{item.label}</Link>
                {i < t.legalLinks.length - 1 && <span className="footer-dot">·</span>}
              </span>
            ))}
            <span className="footer-dot">·</span>
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
          </div>
        </div>
      </footer>
    </>
  );
}
