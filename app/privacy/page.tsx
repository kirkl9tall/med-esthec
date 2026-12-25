"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  const [lang, setLang] = useState<Lang>("de");

  const de = {
    tag: "Rechtliche Informationen",
    title: "Datenschutzerklärung",
    sections: [
      {
        title: "1. Verantwortliche Stelle",
        text: "Verantwortlich für die Datenverarbeitung auf dieser Website ist:\n\nMedEsthec — Dipl. Arzt Awad Abuawad\nSeefeldstrasse 187, 8008 Zürich\nTelefon: 044 244 09 90\nE-Mail: info@med-esthec.ch"
      },
      {
        title: "2. Erhebung und Verarbeitung personenbezogener Daten",
        text: "Wir erheben personenbezogene Daten nur, wenn Sie uns diese im Rahmen einer Kontaktaufnahme, einer Terminbuchung oder der Nutzung unserer Webseite freiwillig mitteilen. Die erhobenen Daten werden ausschliesslich für den angegebenen Zweck verwendet und nicht an Dritte weitergegeben."
      },
      {
        title: "3. Terminbuchung",
        text: "Für die Online-Terminbuchung nutzen wir den Dienst Zollsoft (zollsoft.de). Bei der Buchung werden Ihre Angaben an diesen Anbieter übermittelt. Es gelten die Datenschutzbestimmungen von Zollsoft."
      },
      {
        title: "4. Kontaktformular",
        text: "Wenn Sie uns über das Kontaktformular eine Anfrage zukommen lassen, werden Ihre Angaben zur Bearbeitung der Anfrage und für mögliche Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter."
      },
      {
        title: "5. Cookies",
        text: "Diese Website verwendet keine Tracking-Cookies. Es werden ausschliesslich technisch notwendige Cookies verwendet, die für den Betrieb der Website erforderlich sind."
      },
      {
        title: "6. Server-Logfiles",
        text: "Der Hostinganbieter erhebt und speichert automatisch Informationen in Server-Logfiles (IP-Adresse, Browsertyp, Betriebssystem, Referrer-URL, Uhrzeit der Serveranfrage). Diese Daten sind nicht bestimmten Personen zuordenbar und werden nicht mit anderen Datenquellen zusammengeführt."
      },
      {
        title: "7. Ihre Rechte",
        text: "Sie haben das Recht auf Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten, auf Berichtigung unrichtiger Daten, auf Löschung Ihrer Daten sowie auf Einschränkung der Verarbeitung. Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: info@med-esthec.ch"
      },
      {
        title: "8. Anwendbares Recht",
        text: "Es gilt das Datenschutzgesetz der Schweiz (DSG) sowie, soweit anwendbar, die Datenschutz-Grundverordnung der EU (DSGVO)."
      },
      {
        title: "9. Änderungen dieser Datenschutzerklärung",
        text: "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht. Datum der letzten Aktualisierung: März 2025."
      },
    ]
  };

  const en = {
    tag: "Legal Information",
    title: "Privacy Policy",
    sections: [
      {
        title: "1. Data Controller",
        text: "The party responsible for data processing on this website is:\n\nMedEsthec — Dipl. Arzt Awad Abuawad\nSeefeldstrasse 45, 8008 Zurich\nPhone: 044 244 09 90\nEmail: info@med-esthec.ch"
      },
      {
        title: "2. Collection and Processing of Personal Data",
        text: "We only collect personal data when you voluntarily provide it to us via contact forms, appointment bookings or use of our website. The data collected is used exclusively for the stated purpose and is not passed on to third parties."
      },
      {
        title: "3. Appointment Booking",
        text: "For online appointment booking, we use the Zollsoft service (zollsoft.de). When booking, your details are transmitted to this provider. Zollsoft's privacy policy applies."
      },
      {
        title: "4. Contact Form",
        text: "If you send us an enquiry via the contact form, your details will be stored for the purpose of processing the request and for any follow-up questions. We will not share this data without your consent."
      },
      {
        title: "5. Cookies",
        text: "This website does not use tracking cookies. Only technically necessary cookies required for the operation of the website are used."
      },
      {
        title: "6. Server Log Files",
        text: "The hosting provider automatically collects and stores information in server log files (IP address, browser type, operating system, referrer URL, time of server request). This data cannot be attributed to specific individuals and is not merged with other data sources."
      },
      {
        title: "7. Your Rights",
        text: "You have the right to information about your personal data stored with us, to correction of inaccurate data, to deletion of your data and to restriction of processing. To exercise your rights, please contact: info@med-esthec.ch"
      },
      {
        title: "8. Applicable Law",
        text: "Swiss data protection law (DSG) applies, as well as, where applicable, the EU General Data Protection Regulation (GDPR)."
      },
      {
        title: "9. Changes to this Privacy Policy",
        text: "We reserve the right to adapt this privacy policy so that it always complies with current legal requirements. Date of last update: March 2025."
      },
    ]
  };

  const t = lang === "de" ? de : en;

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        :root{--beige:#f5f0e8;--rosedark:#b87060;--sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--text:#444;--muted:#888;--border:#ddd6cc;}
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;line-height:1.6;}
        .page-hero{background:var(--beige);padding:80px 80px 60px;border-bottom:1px solid var(--border);}
        .page-hero-inner{max-width:900px;margin:0 auto;}
        .sec-tag{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);margin-bottom:16px;display:flex;align-items:center;gap:10px;}
        .sec-tag::before{content:'';width:28px;height:1px;background:var(--rosedark);}
        h1{font-family:var(--font-dm-serif),serif;font-size:clamp(36px,4vw,60px);color:var(--sage2);font-weight:400;line-height:1.1;}
        .content{max-width:900px;margin:0 auto;padding:80px;}
        .block{margin-bottom:48px;}
        h2{font-family:var(--font-dm-serif),serif;font-size:22px;color:var(--sage2);margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border);}
        p{font-size:15px;line-height:1.9;color:#555;white-space:pre-line;}
        a{color:var(--rosedark);text-decoration:none;}
        a:hover{text-decoration:underline;}
        @media(max-width:768px){.page-hero,.content{padding:40px 24px;}}
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="sec-tag">{t.tag}</div>
          <h1>{t.title}</h1>
        </div>
      </div>

      <div className="content">
        {t.sections.map(s => (
          <div className="block" key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        ))}
        <p style={{fontSize:13,color:"var(--muted)",marginTop:32}}>
          <Link href="/impressum">{lang === "de" ? "→ Impressum" : "→ Legal Notice"}</Link>
        </p>
      </div>

      <Footer lang={lang} />
    </>
  );
}


