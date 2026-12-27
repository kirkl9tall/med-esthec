"use client";
import Image from "next/image";
import Link from "next/link";
import { Wrap } from "@/components/ui";
import MobileBar from "@/components/MobileBar";
import { useHasArticles } from "@/components/RatgeberProvider";
import type { Lang } from "@/lib/site";
import { openCookieSettings } from "@/lib/stored";
import s from "./Footer.module.css";

const TEXT = {
  de: {
    home: "MedEsthec Startseite",
    tagline: "Praxis für ästhetische Medizin",
    route: "Route anzeigen",
    treatments: "Behandlungen",
    practice: "Praxis",
    network: "Jerumed Netzwerk",
    copy: "© 2026 MedEsthec Zürich. Alle Rechte vorbehalten.",
    cookies: "Cookie-Einstellungen",
    treatmentLinks: [
      { label: "Faltenbehandlung", href: "/faltenbehandlung-zuerich" },
      { label: "Hyaluron Seefeld", href: "/hyaluron-zuerich-seefeld" },
      { label: "Hyaluron Altstetten", href: "/hyaluron-zuerich-altstetten" },
      { label: "Lippen aufspritzen", href: "/lippen-aufspritzen-zuerich" },
      { label: "Endolifting", href: "/endolifting-zuerich-seefeld" },
      { label: "Fett-weg-Spritze", href: "/fett-weg-spritze-zuerich" },
      { label: "Lipolyse", href: "/lipolyse-zuerich" },
      { label: "PRP", href: "/prp-zuerich" },
      { label: "Mesotherapie", href: "/mesotherapie-zuerich" },
    ],
    practiceLinks: [
      { label: "Über uns", href: "/ueber-uns" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Ratgeber", href: "/ratgeber" },
      { label: "Kontakt", href: "/kontakt" },
      { label: "Qualität & Zertifizierung", href: "/qualitaet-zertifizierung" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/privacy" },
    ],
  },
  en: {
    home: "MedEsthec home page",
    tagline: "Clinic for aesthetic medicine",
    route: "Get directions",
    treatments: "Treatments",
    practice: "Clinic",
    network: "Jerumed network",
    copy: "© 2026 MedEsthec Zurich. All rights reserved.",
    cookies: "Cookie settings",
    treatmentLinks: [
      { label: "Wrinkle treatment", href: "/faltenbehandlung-zuerich" },
      { label: "Hyaluron Seefeld", href: "/hyaluron-zuerich-seefeld" },
      { label: "Hyaluron Altstetten", href: "/hyaluron-zuerich-altstetten" },
      { label: "Lip fillers", href: "/lippen-aufspritzen-zuerich" },
      { label: "Endolifting", href: "/endolifting-zuerich-seefeld" },
      { label: "Fat-dissolving injections", href: "/fett-weg-spritze-zuerich" },
      { label: "Lipolysis", href: "/lipolyse-zuerich" },
      { label: "PRP", href: "/prp-zuerich" },
      { label: "Mesotherapy", href: "/mesotherapie-zuerich" },
    ],
    practiceLinks: [
      { label: "About us", href: "/ueber-uns" },
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Guide", href: "/ratgeber" },
      { label: "Contact", href: "/kontakt" },
      { label: "Quality & Certification", href: "/qualitaet-zertifizierung" },
      { label: "Legal notice", href: "/impressum" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
};

const NETWORK = [
  { label: "Praxen Jerumed", href: "https://praxen-jerumed.ch" },
  { label: "Praxis Seefeld", href: "https://praxis-seefeld.ch" },
  { label: "Praxis Altstetten", href: "https://praxis-altstetten.ch" },
  { label: "Praxis Dübendorf", href: "https://hausarztpraxis-duebendorf.ch" },
  { label: "Praxis Winterthur", href: "https://hausarztpraxis-winterthur.ch" },
  { label: "Spitex Jerumed", href: "https://spitex-jerumed.ch" },
];

export default function Footer({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const hasArticles = useHasArticles();
  const practiceLinks = t.practiceLinks.filter((l) => hasArticles || l.href !== "/ratgeber");
  return (
    <>
      <footer className={s.footer}>
        <Wrap className={s.grid}>
          <div>
            <Link href="/" className={s.logo} aria-label={t.home}>
              <Image src="/medesthec-logo.png" alt="" width={70} height={47} />
              <span translate="no">MedEsthec</span>
            </Link>
            <p>{t.tagline}<br />Seefeldstrasse 187, 8008 Zürich</p>
            <a className={s.route} href="https://www.google.com/maps/search/Seefeldstrasse+187+Zürich"
              target="_blank" rel="noopener noreferrer">{t.route}</a>
          </div>
          <nav aria-label={t.treatments}>
            <h2>{t.treatments}</h2>
            {t.treatmentLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <nav aria-label={t.practice}>
            <h2>{t.practice}</h2>
            {practiceLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <nav aria-label={t.network}>
            <h2>{t.network}</h2>
            {NETWORK.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
          </nav>
        </Wrap>
        <Wrap className={s.legal}>
          <span>{t.copy}</span>
          <button type="button" onClick={openCookieSettings}>{t.cookies}</button>
          <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer">Designed by Jerumed Nexus</a>
        </Wrap>
      </footer>
      <MobileBar lang={lang} />
    </>
  );
}
