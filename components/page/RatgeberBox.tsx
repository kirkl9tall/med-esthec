import Link from "next/link";
import { getArticles } from "@/lib/ratgeber";
import { SideBox } from ".";

/** Links from a treatment page to its articles. Empty if there are none. */
export default function RatgeberBox({ treatment }: { treatment: string }) {
  const articles = getArticles().filter((article) => article.treatment === treatment);
  if (!articles.length) return null;
  return (
    <SideBox title="Mehr dazu im Ratgeber">
      {articles.map(({ slug, title }) => (
        <p key={slug}><Link href={`/ratgeber/${slug}`}>{title}</Link></p>
      ))}
    </SideBox>
  );
}
