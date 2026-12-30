import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, GermanPage, PageBody, PageHero, SideBox } from "@/components/page";
import { BookingButton, ButtonLink, PhoneButton } from "@/components/ui";
import { formatDate, getArticles } from "@/lib/ratgeber";
import { CLINIC, JsonLd, SITE, breadcrumbs, pageMetadata } from "../seo";
import ArticleText from "./ArticleText";
import a from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

/** Every other address below /ratgeber is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }));

async function findArticle({ params }: Props) {
  const { slug } = await params;
  return getArticles().find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { metaTitle, description, slug, date } = await findArticle(props);
  return pageMetadata(metaTitle, description, `/ratgeber/${slug}`, {
    type: "article",
    ...(date && { publishedTime: date }),
  });
}

export default async function ArticlePage(props: Props) {
  const { slug, title, description, category, treatment, date, reviewedBy, body } = await findArticle(props);
  const url = `${SITE}/ratgeber/${slug}`;
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    articleSection: category,
    inLanguage: "de-CH",
    image: `${SITE}/og-image.jpg`,
    author: CLINIC,
    publisher: CLINIC,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
      ...(reviewedBy && { reviewedBy: { "@type": "Person", name: reviewedBy } }),
    },
    ...(date && { datePublished: date }),
  };

  return (
    <GermanPage>
      <JsonLd data={articleData} />
      <JsonLd data={breadcrumbs({ name: "Ratgeber", path: "/ratgeber" }, { name: title, path: `/ratgeber/${slug}` })} />
      <PageHero top={<Crumbs parent={{ label: "Ratgeber", href: "/ratgeber" }} current={title} />} tag={category} title={title}>
        <p>{description}</p>
        {(date || reviewedBy) && (
          <p className={a.meta}>
            {date && <time dateTime={date}>{formatDate(date)}</time>}
            {reviewedBy && <span>Medizinisch geprüft von {reviewedBy}</span>}
          </p>
        )}
      </PageHero>
      <PageBody
        aside={
          <SideBox title="Beratung und Behandlung">
            <p>MedEsthec Zürich<br />Seefeldstrasse 187, 8008 Zürich</p>
            <div className={a.buttons}>
              <BookingButton full>Termin online buchen</BookingButton>
              <ButtonLink href={`/behandlungen/${treatment}`} variant="alt" full>Behandlung ansehen</ButtonLink>
              <PhoneButton />
            </div>
          </SideBox>
        }
      >
        <ArticleText>{body}</ArticleText>
      </PageBody>
    </GermanPage>
  );
}
