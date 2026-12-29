"use client";
import { useSyncExternalStore } from "react";
import type { Lang } from "./site";

/**
 * A value kept in localStorage and shared by all components.
 * During the first render (server and hydration) `initial` is used, so both sides always match.
 */
function createStored(key: string) {
  const listeners = new Set<() => void>();
  let memory: string | null = null; // used when the browser blocks localStorage

  const read = () => {
    try {
      return localStorage.getItem(key) ?? memory;
    } catch {
      return memory;
    }
  };
  const write = (value: string) => {
    memory = value;
    try {
      localStorage.setItem(key, value);
    } catch {}
    listeners.forEach((notify) => notify());
  };
  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    window.addEventListener("storage", notify); // changed in another tab
    return () => {
      listeners.delete(notify);
      window.removeEventListener("storage", notify);
    };
  };
  const useValue = (initial: string | null) => useSyncExternalStore(subscribe, read, () => initial);
  return { write, useValue };
}

const language = createStored("lang");
const consent = createStored("cookie-consent");

/** Language chosen by the visitor. German until they choose something else. */
export function useLang(): [Lang, (lang: Lang) => void] {
  return [language.useValue(null) === "en" ? "en" : "de", language.write];
}

export type Consent = "accepted" | "declined";
/* The first cookie window stored "accepted" but did not name Google Analytics.
   That value no longer counts, so those visitors are asked again. */
const ACCEPTED = "accepted-analytics";
export const setConsent = (choice: Consent) => consent.write(choice === "accepted" ? ACCEPTED : choice);

/** "pending" while the page loads, null when the visitor has not chosen yet. */
export function useConsent(): Consent | "pending" | null {
  const value = consent.useValue("pending");
  if (value === ACCEPTED) return "accepted";
  return value === "declined" || value === "pending" ? value : null;
}

const OPEN_COOKIE_SETTINGS = "open-cookie-settings";
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
export function onOpenCookieSettings(open: () => void) {
  window.addEventListener(OPEN_COOKIE_SETTINGS, open);
  return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
}
