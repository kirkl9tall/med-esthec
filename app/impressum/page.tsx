"use client";
import { useState } from "react";
import Link from "next/link";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function ImpressumPage() {
  const [lang, setLang] = useState<Lang>("de");

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        :root{--beige:#f5f0e8;--rose:#e8c4b8;--rosedark:#b87060;--sage:#4a5e4a;--sage2:#3a4e3a;--cream:#faf8f4;--text:#444;--muted:#888;--border:#ddd6cc;}
        body{font-family:var(--font-dm-sans),sans-serif;color:var(--text);background:var(--cream);font-weight:300;line-height:1.6;}
        .page-hero{background:var(--beige);padding:80px 80px 60px;border-bottom:1px solid var(--border);}
        .page-hero-inner{max-width:900px;margin:0 auto;}
        .sec-tag{font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--rosedark);margin-bottom:16px;display:flex;align-items:center;gap:10px;}
        .sec-tag::before{content:'';width:28px;height:1px;background:var(--rosedark);}
        h1{font-family:var(--font-dm-serif),serif;font-size:clamp(36px,4vw,60px);color:var(--sage2);font-weight:400;line-height:1.1;}
        .content{max-width:900px;margin:0 auto;padding:80px;}
        .block{margin-bottom:48px;}
        h2{font-family:var(--font-dm-serif),serif;font-size:24px;color:var(--sage2);margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid var(--border);}
        p,address{font-size:15px;line-height:1.8;color:#555;margin-bottom:10px;font-style:normal;}
        a{color:var(--rosedark);text-decoration:none;}
        a:hover{text-decoration:underline;}
        @media(max-width:768px){.page-hero,.content{padding:40px 24px;}}
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="sec-tag">{lang === "de" ? "Rechtliche Informationen" : "Legal Information"}</div>
          <h1>{lang === "de" ? "Impressum" : "Legal Notice"}</h1>
        </div>
      </div>

      <div className="content">
        <div className="block">
          <h2>{lang === "de" ? "Betreiber dieser Website" : "Website Operator"}</h2>
          <address>
            <strong>MedEsthec — Praxis für Ästhetische Medizin</strong><br/>
            Dipl. Arzt Awad Abuawad<br/>
            {lang === "de" ? "Hauptstandort: Seefeldstrasse 187, 8008 Zürich" : "Main Clinic: Seefeldstrasse 187, 8008 Zürich"}<br/>
            {lang === "de" ? "Zweitstandort (Sprechstunden nach Vereinbarung): Badenerstrasse 621, 8048 Zürich" : "Branch (Consultations by appointment): Badenerstrasse 621, 8048 Zürich"}<br/>
            Schweiz
          </address>
        </div>

        <div className="block">
          <h2>{lang === "de" ? "Kontakt" : "Contact"}</h2>
          <p>Telefon: <a href="tel:0442440990">044 244 09 90</a></p>
          <p>E-Mail: <a href="mailto:info@med-esthec.ch">info@med-esthec.ch</a></p>
          <p>Website: <a href="https://www.med-esthec.ch">www.med-esthec.ch</a></p>
        </div>

        <div className="block">
          <h2>{lang === "de" ? "Berufsbezeichnung & Zulassung" : "Professional Title & Licence"}</h2>
          <p>{lang === "de"
            ? "Dipl. Arzt Awad Abuawad ist approbierter Arzt (Praktischer Arzt) mit Berufsausübungsbewilligung im Kanton Zürich, Schweiz."
            : "Dipl. Arzt Awad Abuawad is a licensed physician (General Practitioner) with a licence to practise medicine in the Canton of Zurich, Switzerland."}</p>
          <p>{lang === "de" ? "Zuständige Aufsichtsbehörde:" : "Competent supervisory authority:"}<br/>
            Gesundheitsdirektion Kanton Zürich<br/>
            Stampfenbachstrasse 30, 8090 Zürich
          </p>
          <div style={{ marginTop: 14, padding: "14px 18px", background: "#f0f5f0", borderLeft: "3px solid var(--sage)", borderRadius: 2 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "var(--sage2)" }}>
              {lang === "de" ? "Offizielle Qualitätsstandards & Zertifizierungen:" : "Official Quality Standards & Licenses:"}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 13 }}>
              <Link href="/qualitaet-zertifizierung" style={{ color: "var(--rosedark)", fontWeight: 600 }}>
                {lang === "de" ? "Qualität, Bewilligungen & Zertifizierung ansehen →" : "View Quality, Licenses & Certification →"}
              </Link>
            </p>
          </div>
        </div>

        <div className="block">
          <h2>{lang === "de" ? "Mehrwertsteuer" : "VAT Status"}</h2>
          <p>{lang === "de"
            ? "Ärztliche Heilbehandlungen sind gemäss Art. 21 Abs. 2 Ziff. 2 MWSTG von der Mehrwertsteuer befreit."
            : "Medical therapeutic treatments are exempt from VAT pursuant to Art. 21 para. 2 no. 2 of the Swiss VAT Act (MWSTG)."}</p>
        </div>

        <div className="block">
          <h2>{lang === "de" ? "Haftungsausschluss" : "Disclaimer"}</h2>
          <p>{lang === "de"
            ? "Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr. Die medizinischen Informationen auf dieser Website dienen nur zu allgemeinen Informationszwecken und ersetzen keine ärztliche Beratung."
            : "The content of this website has been compiled with the utmost care. However, we cannot guarantee the accuracy, completeness or topicality of the content. The medical information on this website is for general informational purposes only and does not replace medical advice."}</p>
        </div>

        <div className="block">
          <h2>{lang === "de" ? "Urheberrecht" : "Copyright"}</h2>
          <p>{lang === "de"
            ? "Die auf dieser Website veröffentlichten Inhalte und Werke unterliegen dem Schweizer Urheberrecht. Jede vom Urheberrecht nicht zugelassene Verwertung bedarf der schriftlichen Zustimmung des jeweiligen Autors oder Erstellers."
            : "The content and works published on this website are governed by Swiss copyright law. Any use not permitted by copyright law requires the written consent of the respective author or creator."}</p>
        </div>

        <p style={{fontSize:13,color:"var(--muted)",display:"flex",gap:16,flexWrap:"wrap"}}>
          <Link href="/qualitaet-zertifizierung">{lang === "de" ? "→ Qualität, Bewilligungen & Zertifizierung" : "→ Quality, Licenses & Certification"}</Link>
          <Link href="/privacy">{lang === "de" ? "→ Datenschutzerklärung" : "→ Privacy Policy"}</Link>
        </p>
      </div>

      <Footer lang={lang} />
    </>
  );
}


