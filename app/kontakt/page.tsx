"use client";
import { useState, useRef } from "react";
import NavBar, { Lang } from "@/components/NavBar";
import Footer from "@/components/Footer";

const EMAILJS_SERVICE  = "service_j9o8jnc";
const EMAILJS_TEMPLATE = "template_fbt5c4c";
const EMAILJS_KEY      = "B_fJZKVRIM0c9S-mA";

export default function KontaktPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const nameRef    = useRef<HTMLInputElement>(null);
  const emailRef   = useRef<HTMLInputElement>(null);
  const phoneRef   = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async () => {
    setError("");
    const name    = nameRef.current?.value.trim() ?? "";
    const email   = emailRef.current?.value.trim() ?? "";
    const phone   = phoneRef.current?.value.trim() ?? "";
    const subject = subjectRef.current?.value.trim() ?? "";
    const message = messageRef.current?.value.trim() ?? "";

    if (!name || !email || !message) {
      setError(lang === "de" ? "Bitte füllen Sie alle Pflichtfelder aus." : "Please fill in all required fields.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id:  EMAILJS_SERVICE,
          template_id: EMAILJS_TEMPLATE,
          user_id:     EMAILJS_KEY,
          template_params: { from_name: name, from_email: email, phone, subject, message, email },
        }),
      });
      if (res.ok) {
        setSent(true);
        [nameRef, emailRef, phoneRef, subjectRef].forEach(r => { if (r.current) r.current.value = ""; });
        if (messageRef.current) messageRef.current.value = "";
      } else { throw new Error("Send failed"); }
    } catch {
      setError(lang === "de" ? "Fehler beim Senden. Bitte versuchen Sie es erneut." : "Error sending message. Please try again.");
    }
    setSending(false);
  };

  const t = {
    de: {
      tag: "Kontakt",
      title: "Zögern Sie nicht\nuns zu schreiben",
      formTitle: "Nachricht senden",
      fields: { name: "Vollständiger Name", email: "E-Mail Adresse", phone: "Telefonnummer", subject: "Betreff", message: "Ihre Nachricht", send: "Nachricht senden", sent: "✓ Nachricht gesendet!" },
      infoTitle: "Praxis Infos",
      hours: "Sprechzeiten",
      hoursVal: "Seefeld (Hauptstandort):\nMi. und Fr.: 14–18 Uhr\nSa.: 10–13 & 14–18 Uhr\n\nAltstetten (Zweitstandort):\nSprechstunden nach Vereinbarung",
      address: "Adressen",
      addressVal: "Seefeldstrasse 187\n8008 Zürich, Schweiz",
      address2Val: "Badenerstrasse 621\nCH-8048 Zürich, Schweiz (nach Vereinbarung)",
      address2Label: "Hausarztpraxis Altstetten",
      directions: "Route planen →",
      bookTitle: "Termin buchen",
      bookText: "Buchen Sie Ihren Termin bequem online.",
      bookBtn: "Online buchen",
    },
    en: {
      tag: "Contact",
      title: "Don't hesitate\nto write to us",
      formTitle: "Send a message",
      fields: { name: "Full name", email: "Email address", phone: "Phone number", subject: "Subject", message: "Your message", send: "Send message", sent: "✓ Message sent!" },
      infoTitle: "Practice Info",
      hours: "Opening hours",
      hoursVal: "Seefeld (Main Clinic):\nWed. and Fri.: 2–6 PM\nSat.: 10–1 & 2–6 PM\n\nAltstetten (Branch):\nConsultations by appointment",
      address: "Locations",
      addressVal: "Seefeldstrasse 187\n8008 Zürich, Switzerland",
      address2Val: "Badenerstrasse 621\nCH-8048 Zürich, Switzerland (by appointment)",
      address2Label: "Hausarztpraxis Altstetten",
      directions: "Get directions →",
      bookTitle: "Book appointment",
      bookText: "Conveniently book your appointment online.",
      bookBtn: "Book online",
    },
  }[lang];

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --beige: #f5f0e8; --rose: #e8c4b8; --rosedark: #b87060;
          --sage: #4a5e4a; --sage2: #3a4e3a; --cream: #faf8f4;
          --dark: #2a2a2a; --text: #444; --muted: #888; --border: #ddd6cc;
        }
        body { font-family: var(--font-dm-sans), sans-serif; color: var(--text); background: var(--cream); font-weight: 300; }
        input:focus, textarea:focus { border-color: var(--rosedark) !important; outline: none; }

        .k-hero { background: var(--beige); padding: 80px 80px 60px; }
        .k-hero-inner { max-width: 1280px; margin: 0 auto; }
        .k-tag { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--rosedark); margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .k-tag-line { width: 28px; height: 1px; background: var(--rosedark); display: inline-block; flex-shrink: 0; }

        .k-body { padding: 80px 80px 100px; }
        .k-grid { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 1.4fr 1fr; gap: 80px; }

        .k-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 0; }
        .k-field { width: 100%; padding: 13px 16px; border: 1px solid var(--border); background: white; font-family: var(--font-dm-sans), sans-serif; font-size: 13px; color: var(--dark); border-radius: 2px; margin-bottom: 14px; display: block; }
        .k-textarea { width: 100%; padding: 13px 16px; border: 1px solid var(--border); background: white; font-family: var(--font-dm-sans), sans-serif; font-size: 13px; color: var(--dark); border-radius: 2px; margin-bottom: 14px; display: block; height: 140px; resize: vertical; }

        .k-info-item { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid var(--border); }
        .k-info-label { font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--rosedark); margin-bottom: 6px; }
        .k-info-link { font-size: 16px; color: var(--sage2); text-decoration: none; font-family: var(--font-dm-serif), serif; }
        .k-info-link:hover { color: var(--rosedark); }

        .k-map { margin-bottom: 32px; border-radius: 4px; overflow: hidden; border: 1px solid var(--border); }
        .k-book-cta { background: var(--beige); padding: 28px; border-radius: 4px; }

        .k-send-btn { padding: 14px 40px; color: white; border: none; font-family: inherit; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; border-radius: 2px; font-weight: 500; transition: background 0.3s; }

        @media (max-width: 960px) {
          .k-hero { padding: 60px 28px 40px; }
          .k-body { padding: 48px 28px 80px; }
          .k-grid { grid-template-columns: 1fr; gap: 48px; }
        }

        @media (max-width: 600px) {
          .k-hero { padding: 48px 20px 36px; }
          .k-body { padding: 36px 16px 60px; }
          .k-form-row { grid-template-columns: 1fr; gap: 0; }
          .k-grid { gap: 40px; }
        }
      `}</style>

      <NavBar lang={lang} setLang={setLang} />

      <div className="k-hero">
        <div className="k-hero-inner">
          <div className="k-tag">
            <span className="k-tag-line" />
            {t.tag}
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px,5vw,72px)", color: "var(--sage2)", fontWeight: 400, lineHeight: 1.1, whiteSpace: "pre-line" }}>
            {t.title}
          </h1>
        </div>
      </div>

      <div className="k-body">
        <div className="k-grid">

          {/* FORM */}
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "var(--sage2)", marginBottom: 32 }}>{t.formTitle}</h2>
            <div className="k-form-row">
              <input ref={nameRef} className="k-field" placeholder={t.fields.name} />
              <input ref={emailRef} className="k-field" placeholder={t.fields.email} type="email" />
            </div>
            <input ref={phoneRef} className="k-field" placeholder={t.fields.phone} type="tel" />
            <input ref={subjectRef} className="k-field" placeholder={t.fields.subject} />
            <textarea ref={messageRef} className="k-textarea" placeholder={t.fields.message} />
            {error && <p style={{ color: "#b87060", fontSize: 13, marginBottom: 12 }}>{error}</p>}
            {sent && <p style={{ color: "#4a5e4a", fontSize: 13, marginBottom: 12 }}>✓ {lang === "de" ? "Nachricht erfolgreich gesendet!" : "Message sent successfully!"}</p>}
            <button
              onClick={handleSubmit}
              disabled={sending}
              className="k-send-btn"
              style={{ background: sent ? "var(--sage)" : "var(--rosedark)", opacity: sending ? 0.7 : 1, cursor: sending ? "wait" : "pointer" }}>
              {sending ? (lang === "de" ? "Wird gesendet..." : "Sending...") : sent ? t.fields.sent : t.fields.send}
            </button>
          </div>

          {/* INFO */}
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "var(--sage2)", marginBottom: 36 }}>{t.infoTitle}</h2>

            <div className="k-info-item">
              <div className="k-info-label">📞 Telefon</div>
              <a href="tel:0442440990" className="k-info-link">044 244 09 90</a>
            </div>
            <div className="k-info-item">
              <div className="k-info-label">📧 E-Mail</div>
              <a href="mailto:info@med-esthec.ch" className="k-info-link">info@med-esthec.ch</a>
            </div>
            <div className="k-info-item">
              <div className="k-info-label">🕐 {t.hours}</div>
              <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.9, whiteSpace: "pre-line" }}>{t.hoursVal}</p>
            </div>
            <div className="k-info-item">
              <div className="k-info-label">📍 {t.address}</div>
              <p style={{ fontSize: 13, color: "var(--rosedark)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Praxis am Seefeld</p>
              <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.9, whiteSpace: "pre-line", marginBottom: 10 }}>{t.addressVal}</p>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Seefeldstrasse+187,+8008+Zürich"
                target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 12, color: "var(--rosedark)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                {t.directions}
              </a>
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px dashed var(--border)" }}>
                <p style={{ fontSize: 13, color: "var(--rosedark)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{t.address2Label}</p>
                <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.9, whiteSpace: "pre-line", marginBottom: 10 }}>{t.address2Val}</p>
                <a href="https://www.google.com/maps/dir/?api=1&destination=Badenerstrasse+621,+8048+Zürich"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 12, color: "var(--rosedark)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                  {t.directions}
                </a>
              </div>
            </div>

            <div className="k-map">
              <iframe
                src="https://maps.google.com/maps?q=Seefeldstrasse+187,+8008+Z%C3%BCrich&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%" height="220" style={{ border: 0, display: "block" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="k-book-cta">
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "var(--sage2)", marginBottom: 10 }}>{t.bookTitle}</div>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, marginBottom: 20 }}>{t.bookText}</p>
              <a href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-block", padding: "12px 28px", background: "var(--sage)", color: "white", textDecoration: "none", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 2, fontWeight: 500 }}>
                {t.bookBtn}
              </a>
            </div>
          </div>

        </div>
      </div>

      <Footer lang={lang} />
    </>
  );
}
