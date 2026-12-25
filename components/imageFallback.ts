import type { SyntheticEvent } from "react";

/**
 * Stand-in for a photo that is still missing from /public.
 * A flat beige panel with the MedEsthec mark, instead of the browser's
 * broken-image icon. Inlined as a data: URI so it needs no network request
 * (allowed by the `img-src 'self' data:` CSP in next.config.ts).
 */
export const MISSING_IMAGE_SRC =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'>" +
      "<rect width='400' height='260' fill='#ede7db'/>" +
      "<text x='200' y='142' text-anchor='middle' font-family='Georgia,serif' " +
      "font-size='34' fill='#e8c4b8'>✦</text>" +
    "</svg>"
  );

/**
 * Swap a failed image for the placeholder. Self-healing: once the real file
 * exists in /public the image loads normally and this never fires.
 */
export function onImageError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return; // placeholder itself failed — stop
  img.dataset.fallbackApplied = "1";
  img.src = MISSING_IMAGE_SRC;
}

/**
 * For purely decorative images: hide rather than show a placeholder panel.
 * Keeps layout space so nothing shifts when the real file is added.
 */
export function hideOnImageError(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.visibility = "hidden";
}
