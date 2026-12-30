import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardGrid, Crumbs, GermanPage, PageHero } from "@/components/page";
import { Card, Wrap } from "@/components/ui";
import { formatDate, getArticles } from "@/lib/ratgeber";
import { JsonLd, breadcrumbs, pageMetadata } from "./seo";
import s from "@/components/page/page.module.css";

const TITLE = "Ratgeber Ästhetische Medizin";
const LEAD = "Verständliche Informationen zu Behandlungen, Kosten, Ablauf und Risiken.";

export function generateMetadata(): Metadata {
  if (!getArticles().length) return {};
  return pageMetadata(`${TITLE} Zürich | MedEsthec`, LEAD, "/ratgeber", { type: "website" });
}

export default function RatgeberPage() {
  const articles = getArticles();
  if (!articles.length) notFound();
  return (
    <GermanPage>
      <JsonLd data={breadcrumbs({ name: "Ratgeber", path: "/ratgeber" })} />
      <PageHero top={<Crumbs parent={null} current="Ratgeber" />} tag="MedEsthec Zürich" title={TITLE}>
        <p>{LEAD}</p>
      </PageHero>
      <Wrap className={s.section}>
        <CardGrid>
          {articles.map(({ slug, category, title, description, date }) => (
            <Card as="article" key={slug}>
              <p className={s.tag}>{category}</p>
              <h2>{title}</h2>
              <p>{description}</p>
              {date && <p><time dateTime={date}>{formatDate(date)}</time></p>}
              <Link href={`/ratgeber/${slug}`} aria-label={`Artikel lesen: ${title}`}>Artikel lesen</Link>
            </Card>
          ))}
        </CardGrid>
      </Wrap>
    </GermanPage>
  );
}
