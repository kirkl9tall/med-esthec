export type Lang = "de" | "en";

export const BOOKING_URL = "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking";
export const PHONE_HREF = "tel:+41442440990";
export const PHONE_LABEL = "044 244 09 90";
export const EMAIL = "info@med-esthec.ch";

/** Send Google Analytics events. Does nothing if gtag is not loaded. */
export function track(...events: string[]) {
  const { gtag } = window as { gtag?: (...args: unknown[]) => void };
  if (typeof gtag !== "function") return;
  events.forEach((name) => gtag("event", name));
}
