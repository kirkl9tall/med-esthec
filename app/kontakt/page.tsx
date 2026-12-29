"use client";
import { useRef, useState, type FormEvent } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/page";
import { BookingButton, Button, Card, PhoneLink, Wrap } from "@/components/ui";
import { EMAIL } from "@/lib/site";
import f from "@/components/form.module.css";
import { useLang } from "@/lib/stored";
import s from "@/components/page/page.module.css";

const EMAILJS_SERVICE  = "service_j9o8jnc";
const EMAILJS_TEMPLATE = "template_fbt5c4c";
const EMAILJS_KEY      = "B_fJZKVRIM0c9S-mA";

const TEXT = {
  de: {
    tag: "Kontakt",
    title: "Zögern Sie nicht\nuns zu schreiben",
    formTitle: "Nachricht senden",
    required: "Bitte füllen Sie alle Pflichtfelder aus.",
    failed: "Fehler beim Senden. Bitte versuchen Sie es erneut.",
    success: "✓ Nachricht erfolgreich gesendet!",
    sending: "Wird gesendet...",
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
    required: "Please fill in all required fields.",
    failed: "Error sending message. Please try again.",
    success: "✓ Message sent successfully!",
    sending: "Sending...",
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
};

const REQUIRED = ["name", "email", "message"];

export default function KontaktPage() {
  const [lang, setLang] = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "required" | "failed">("idle");
  const [missing, setMissing] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const t = TEXT[lang];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || !form.current) return;

    const data = new FormData(form.current);
    const [name, email, phone, subject, message] =
      ["name", "email", "phone", "subject", "message"].map((key) => String(data.get(key) ?? "").trim());

    const empty = REQUIRED.filter((key) => !String(data.get(key) ?? "").trim());
    setMissing(empty);
    if (empty.length) {
      setStatus("required");
      (form.current.elements.namedItem(empty[0]) as HTMLElement).focus();
      return;
    }

    setStatus("sending");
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
      if (!res.ok) throw new Error("Send failed");
      setStatus("sent");
      form.current?.reset();
    } catch {
      setStatus("failed");
    }
  };

  const required = (name: string) => ({
    name,
    required: true,
    "aria-invalid": missing.includes(name) || undefined,
    "aria-describedby": missing.includes(name) ? "form-status" : undefined,
  });
  const problem = status === "required" || status === "failed";

  // method="post": if the form is sent before the script has loaded, no personal data ends up in the address.
  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main>
        <PageHero tag={t.tag} title={t.title} />
        <Wrap className={`${s.section} ${s.contact}`}>
          <div className={s.formSide}>
            <h2>{t.formTitle}</h2>
            <form ref={form} className={f.form} method="post" noValidate onSubmit={handleSubmit}>
              <div className={f.two}>
                <label className={f.field}>{t.fields.name}<input autoComplete="name" {...required("name")} /></label>
                <label className={f.field}>
                  {t.fields.email}
                  <input type="email" inputMode="email" autoComplete="email" spellCheck={false} {...required("email")} />
                </label>
              </div>
              <label className={f.field}>{t.fields.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
              <label className={f.field}>{t.fields.subject}<input name="subject" /></label>
              <label className={f.field}>{t.fields.message}<textarea rows={6} {...required("message")} /></label>
              <Button type="submit" full disabled={status === "sending"}>
                {status === "sending" ? t.sending : status === "sent" ? t.fields.sent : t.fields.send}
              </Button>
              <p id="form-status" role="status" className={`${f.status}${problem ? ` ${f.problem}` : ""}`}>
                {status === "sent" && t.success}
                {status === "required" && t.required}
                {status === "failed" && t.failed}
              </p>
            </form>
          </div>

          <div>
            <h2>{t.infoTitle}</h2>
            <dl className={s.info}>
              <div><dt>📞 Telefon</dt><dd><PhoneLink /></dd></div>
              <div><dt>📧 E-Mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div><dt>🕐 {t.hours}</dt><dd>{t.hoursVal}</dd></div>
              <div>
                <dt>📍 {t.address}</dt>
                <dd>
                  <strong>Praxis am Seefeld</strong>
                  <p>{t.addressVal}</p>
                  <a href="https://www.google.com/maps/dir/?api=1&destination=Seefeldstrasse+187,+8008+Zürich"
                    target="_blank" rel="noopener noreferrer">{t.directions}</a>
                </dd>
                <dd>
                  <strong>{t.address2Label}</strong>
                  <p>{t.address2Val}</p>
                  <a href="https://www.google.com/maps/dir/?api=1&destination=Badenerstrasse+621,+8048+Zürich"
                    target="_blank" rel="noopener noreferrer">{t.directions}</a>
                </dd>
              </div>
            </dl>
            <iframe className={s.map} title="Google Maps: Seefeldstrasse 187, 8008 Zürich"
              src="https://maps.google.com/maps?q=Seefeldstrasse+187,+8008+Z%C3%BCrich&t=&z=16&ie=UTF8&iwloc=&output=embed"
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <Card>
              <h3>{t.bookTitle}</h3>
              <p>{t.bookText}</p>
              <BookingButton>{t.bookBtn}</BookingButton>
            </Card>
          </div>
        </Wrap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
