import { BookingButton, PhoneLink } from "@/components/ui";
import type { Lang } from "@/lib/site";
import s from "./MobileBar.module.css";

/** Fixed bar on phones. Replaces the old floating button and keeps its Analytics event. */
export default function MobileBar({ lang }: { lang: Lang }) {
  return (
    <div className={s.bar} role="group" aria-label={lang === "de" ? "Schnellkontakt" : "Quick contact"}>
      <PhoneLink className={s.call}>{lang === "de" ? "Anrufen" : "Call"}</PhoneLink>
      <BookingButton className={s.book} events={["click_book_aesthetic_consultation"]}>
        {lang === "de" ? "Termin buchen" : "Book appointment"}
      </BookingButton>
    </div>
  );
}
