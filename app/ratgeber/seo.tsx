import type { Metadata } from "next";

export const SITE = "https://www.med-esthec.ch";
export const CLINIC = { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "MedEsthec Zürich", url: SITE };

export function pageMetadata(title: string, description: string, path: string, openGraph: Metadata["openGraph"]): Metadata {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    keywords: null,
    authors: [{ name: "MedEsthec" }],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "MedEsthec Zürich",
      locale: "de_CH",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MedEsthec Zürich — Ästhetische Medizin" }],
      ...openGraph,
    },
  };
}

/** Breadcrumb data for search engines, starting at the home page. */
export const breadcrumbs = (...pages: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Startseite", path: "" }, ...pages].map(({ name, path }, i) => ({
    "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}`,
  })),
});

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}
