import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

/*
 * Articles are the .md files in content/ratgeber. Adding a file adds an article:
 * pages, overview, menu, footer, sitemap and the link on the treatment page follow by themselves.
 * `draft: true` shows the article in `npm run dev` only.
 */
const DIR = path.join(process.cwd(), "content/ratgeber");
const TREATMENTS = path.join(process.cwd(), "app/behandlungen");
const REQUIRED = ["title", "metaTitle", "description", "slug", "category", "treatment"] as const;

export interface Article extends Record<(typeof REQUIRED)[number], string> {
  /** YYYY-MM-DD, or empty */
  date: string;
  /** Name of the doctor who checked the text, or empty */
  reviewedBy: string;
  draft: boolean;
  /** Markdown text */
  body: string;
}

const noCode = { parse: (): object => { throw new Error("Nur YAML ist erlaubt."); } };

function isDate(text: string) {
  const time = Date.parse(`${text}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(time) && new Date(time).toISOString().startsWith(text);
}

function readArticle(file: string): Article {
  const stop = (problem: string): never => { throw new Error(`content/ratgeber/${file}: ${problem}`); };

  let parsed;
  try {
    parsed = matter(fs.readFileSync(path.join(DIR, file), "utf8"), { engines: { javascript: noCode } });
  } catch (error) {
    return stop(`Kopfbereich nicht lesbar. ${(error as Error).message}`);
  }
  const { data, content } = parsed;
  const text = (name: string) => {
    const value: unknown = data[name] ?? "";
    // YAML turns a date without quotes into a Date, and 2026-02-30 into 2 March: that must not pass.
    if (value instanceof Date) {
      const day = value.toISOString().slice(0, 10);
      return parsed.matter.includes(day) ? day : stop(`Das Datum in "${name}" gibt es nicht.`);
    }
    return typeof value === "string" ? value.trim() : stop(`"${name}" muss ein Text sein.`);
  };

  const required = Object.fromEntries(REQUIRED.map((name) => [name, text(name) || stop(`"${name}" fehlt.`)])) as
    Record<(typeof REQUIRED)[number], string>;
  const { slug, treatment } = required;
  const date = text("date");

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) stop(`"slug" darf nur a–z, 0–9 und einzelne Bindestriche enthalten: ${slug}`);
  if (!/^[a-z0-9-]+$/.test(treatment) || !fs.existsSync(path.join(TREATMENTS, treatment, "page.tsx"))) {
    stop(`Die Behandlungsseite /behandlungen/${treatment} gibt es nicht.`);
  }
  if (date && !isDate(date)) stop(`"date" muss leer sein oder so aussehen: 2026-12-27. Gefunden: ${date}`);
  if (typeof data.draft !== "boolean") stop(`"draft" muss true oder false sein.`);
  const reviewedBy = text("reviewedBy");
  if (!data.draft) {
    // Nothing goes online without a date and a medical review.
    const missing = Object.entries({ date, reviewedBy }).filter(([, value]) => !value).map(([name]) => `"${name}"`);
    if (missing.length) stop(`${missing.join(" und ")} fehlt. Bei draft: false müssen "date" und "reviewedBy" ausgefüllt sein.`);
  }
  if (!content.trim()) stop("Der Text fehlt.");

  return { ...required, date, reviewedBy, draft: data.draft, body: content };
}

/** All visible articles, newest first; articles without a date come last. */
export const getArticles = cache((): Article[] => {
  if (!fs.existsSync(DIR)) return [];
  const bySlug = new Map<string, string>();
  const articles = fs.readdirSync(DIR).filter((file) => file.endsWith(".md")).sort().map((file) => {
    const article = readArticle(file);
    const other = bySlug.get(article.slug);
    if (other) throw new Error(`content/ratgeber: ${other} und ${file} haben denselben "slug": ${article.slug}`);
    bySlug.set(article.slug, file);
    return article;
  });
  return articles
    .filter((article) => !article.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
});

/** "2026-12-27" becomes "27. Dezember 2026". */
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("de-CH", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
