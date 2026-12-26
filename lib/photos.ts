interface Photo {
  width: number;
  height: number;
  /** Which part stays visible when the photo is cropped to a circle (CSS object-position). */
  focus?: string;
  /** The picture has text or several parts, so it is shown whole instead of in a circle. */
  whole?: boolean;
}

export const PHOTOS = {
  "/beratung.webp": { width: 2560, height: 1668, focus: "28% 50%" },
  "/biorevitalisierung.webp": { width: 860, height: 573 },
  "/doc2.webp": { width: 1254, height: 1254 },
  "/endolifting.webp": { width: 602, height: 602, whole: true },
  "/hyaluron.jpg": { width: 1000, height: 667, focus: "78% 50%" },
  "/hylase.jpg": { width: 1024, height: 683, focus: "40% 50%" },
  "/ivdrip.webp": { width: 1000, height: 667, focus: "22% 50%" },
  "/julaine.webp": { width: 738, height: 703 },
  "/laser_haarentfernung.jpg": { width: 800, height: 800 },
  "/mesotherapie.jpeg": { width: 682, height: 500, focus: "45% 50%" },
  "/og-image.jpg": { width: 1200, height: 630, whole: true },
  "/prp-before-after.webp": { width: 1151, height: 768, whole: true },
  "/radiofrequenz.jpg": { width: 1200, height: 628, focus: "36% 50%" },
  "/sculptra.webp": { width: 860, height: 573, focus: "55% 50%" },
  "/secretpro.webp": { width: 1200, height: 628, focus: "70% 50%" },
  "/zo_skinhealth.webp": { width: 860, height: 484, focus: "68% 50%" },
} satisfies Record<string, Photo>;

export type PhotoSrc = keyof typeof PHOTOS;

/** Image props for a photo that is cropped to a circle. */
export function roundPhoto(src: PhotoSrc) {
  const { width, height, focus }: Photo = PHOTOS[src];
  return { src, width, height, style: focus ? { objectPosition: focus } : undefined };
}

export const isWhole = (src: PhotoSrc) => Boolean((PHOTOS[src] as Photo).whole);
