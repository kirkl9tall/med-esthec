"use client";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui";
import { track, type Lang } from "@/lib/site";
import s from "./form.module.css";

const EMAILJS_SERVICE  = "service_j9o8jnc";
const EMAILJS_TEMPLATE = "template_fbt5c4c";
const EMAILJS_KEY      = "B_fJZKVRIM0c9S-mA";

const TEXT = {
  de: {
    firstName: "Vorname", lastName: "Nachname", email: "E-Mail", phone: "Telefon",
    treatment: "Behandlung", choose: "Bitte wählen", message: "Nachricht (freiwillig)",
    send: "Anfrage senden", sending: "Wird gesendet…",
    required: "Bitte füllen Sie dieses Feld aus.",
    badEmail: "Bitte prüfen Sie die E-Mail-Adresse.",
    failed: "Fehler beim Senden. Bitte erneut versuchen.",
    sent: "Nachricht gesendet! Wir melden uns bald.",
  },
  en: {
    firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone",
    treatment: "Treatment", choose: "Please choose", message: "Message (optional)",
    send: "Send request", sending: "Sending…",
    required: "Please fill in this field.",
    badEmail: "Please check the email address.",
    failed: "Error sending. Please try again.",
    sent: "Message sent! We’ll be in touch soon.",
  },
};

type RequiredField = "firstName" | "lastName" | "email";
type Problem = "required" | "badEmail";
type Status = "idle" | "sending" | "sent" | "failed";

export default function AppointmentForm({ lang, treatments }: { lang: Lang; treatments: string[] }) {
  const t = TEXT[lang];
  const form = useRef<HTMLFormElement>(null);
  const [problems, setProblems] = useState<Partial<Record<RequiredField, Problem>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || !form.current) return;

    const data = new FormData(form.current);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const [firstName, lastName, email, phone, treatment, message] =
      ["firstName", "lastName", "email", "phone", "treatment", "message"].map(value);

    const found: typeof problems = {};
    if (!firstName) found.firstName = "required";
    if (!lastName) found.lastName = "required";
    if (!email) found.email = "required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "badEmail";
    setProblems(found);
    setStatus("idle");

    const first = Object.keys(found)[0];
    if (first) {
      (form.current.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE, template_id: EMAILJS_TEMPLATE, user_id: EMAILJS_KEY,
          template_params: {
            from_name: `${firstName} ${lastName}`.trim(), from_email: email, phone,
            subject: treatment || "Terminanfrage",
            message: message || `Terminanfrage.\nBehandlung: ${treatment || "Nicht angegeben"}`,
            email,
          },
        }),
      });
      if (!res.ok) throw new Error("Send failed");
      setStatus("sent");
      form.current?.reset();
      track("generate_lead");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name: RequiredField, props: React.ComponentProps<"input">) => (
    <label className={s.field}>
      {t[name]}
      <input name={name} required aria-invalid={problems[name] ? true : undefined}
        aria-describedby={problems[name] ? `${name}-problem` : undefined} {...props} />
      {problems[name] && <span id={`${name}-problem`} className={s.problem}>{t[problems[name]]}</span>}
    </label>
  );

  // method="post": if the form is sent before the script has loaded, no personal data ends up in the address.
  return (
    <form ref={form} className={s.form} method="post" noValidate onSubmit={handleSubmit}>
      <div className={s.two}>
        {field("firstName", { autoComplete: "given-name" })}
        {field("lastName", { autoComplete: "family-name" })}
      </div>
      <div className={s.two}>
        {field("email", { type: "email", inputMode: "email", autoComplete: "email", spellCheck: false })}
        <label className={s.field}>
          {t.phone}
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label className={s.field}>
        {t.treatment}
        <select name="treatment" defaultValue="">
          <option value="">{t.choose}</option>
          {treatments.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className={s.field}>
        {t.message}
        <textarea name="message" rows={4} />
      </label>
      <Button type="submit" full disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </Button>
      <p role="status" className={`${s.status}${status === "failed" ? ` ${s.problem}` : ""}`}>
        {status === "sent" && t.sent}
        {status === "failed" && t.failed}
      </p>
    </form>
  );
}
