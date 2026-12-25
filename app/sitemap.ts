import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.med-esthec.ch";
  const lastMod = new Date();

  const treatments = [
    "beratung", "biorevitalisierung", "botox", "endolifting", "falten", 
    "haarentfernung", "hyaluron", "hylase", "hyperhidrosis", "ivdrip", 
    "julaine", "lipolyse", "mesotherapie", "prp", "radiofrequenz", 
    "sculptra", "secretpro", "vaginalverjuengung", "zo-skinhealth"
  ];

  const treatmentUrls: MetadataRoute.Sitemap = treatments.map(slug => ({
    url: `${base}/behandlungen/${slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: 0.8
  }));

  return [
    { url: base,                          lastModified: lastMod, changeFrequency: "monthly",  priority: 1.0 },
    { url: `${base}/behandlungen`,        lastModified: lastMod, changeFrequency: "monthly",  priority: 0.9 },
    ...treatmentUrls,
    { url: `${base}/botox-zuerich-seefeld`,       lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/hyaluron-zuerich-seefeld`,   lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/endolifting-zuerich-seefeld`,lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/botox-zuerich-altstetten`,   lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/hyaluron-zuerich-altstetten`,lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/lippen-aufspritzen-zuerich`, lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/fett-weg-spritze-zuerich`,   lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/faltenbehandlung-zuerich`,   lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/mesotherapie-zuerich`,       lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/prp-zuerich`,                lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/prp-haare-zuerich`,          lastModified: lastMod, changeFrequency: "monthly",  priority: 0.9 },
    { url: `${base}/gesichtsreinigung-zuerich`,  lastModified: lastMod, changeFrequency: "monthly",  priority: 0.9 },
    { url: `${base}/gesichtsverjuengung-anti-aging-zuerich`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/lipolyse-zuerich`,           lastModified: lastMod, changeFrequency: "monthly",  priority: 0.85 },
    { url: `${base}/ueber-uns`,   lastModified: lastMod, changeFrequency: "yearly",   priority: 0.7 },
    { url: `${base}/team`,        lastModified: lastMod, changeFrequency: "yearly",   priority: 0.6 },
    { url: `${base}/faq`,         lastModified: lastMod, changeFrequency: "monthly",  priority: 0.6 },
    { url: `${base}/kontakt`,     lastModified: lastMod, changeFrequency: "yearly",   priority: 0.7 },
    { url: `${base}/impressum`,   lastModified: lastMod, changeFrequency: "yearly",   priority: 0.3 },
    { url: `${base}/privacy`,     lastModified: lastMod, changeFrequency: "yearly",   priority: 0.3 },
  ];
}
