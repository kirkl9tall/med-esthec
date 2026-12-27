import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import s from "@/components/page/page.module.css";
import a from "./article.module.css";

/** The parts of the HTML tree that are used here */
interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

const PRICE = /((?:ab )?CHF [\d'’]+(?:\.–|\.\d\d)?)/;
const ROLES: Record<string, string> = { table: "table", thead: "rowgroup", tbody: "rowgroup", tr: "row", th: "columnheader", td: "cell" };

const isTag = (node: Node, name: string) => node.tagName === name;
const textOf = (node: Node): string => node.value ?? (node.children ?? []).map(textOf).join("");
const find = (node: Node, name: string): Node[] =>
  (node.children ?? []).flatMap((child) => [...(isTag(child, name) ? [child] : []), ...find(child, name)]);

/** Marks prices, and gives tables what they need to become blocks on phones. The text stays as it is. */
function prepare(node: Node) {
  if (isTag(node, "table")) {
    const head = find(node, "th").map(textOf);
    for (const row of find(node, "tr")) {
      row.children?.filter((cell) => isTag(cell, "td")).forEach((cell, i) => {
        cell.properties = { ...cell.properties, dataLabel: head[i] };
      });
    }
  }
  const role = ROLES[node.tagName ?? ""];
  if (role) node.properties = { ...node.properties, role, ...(role === "columnheader" && { scope: "col" }) };

  node.children?.forEach(prepare);
  node.children = node.children?.flatMap((child): Node[] => {
    if (child.type !== "text") return [child];
    return child.value!.split(PRICE).filter(Boolean).map((value) => {
      const text = { type: "text", value };
      return PRICE.test(value)
        ? { type: "element", tagName: "span", properties: { className: [a.price] }, children: [text] }
        : text;
    });
  });
}

/** The first paragraph is the short answer and is set larger. */
function markLead(tree: Node) {
  const first = tree.children?.find((node) => node.type === "element");
  if (first && isTag(first, "p")) first.properties = { ...first.properties, className: [s.lead] };
}

const components: Components = {
  a: ({ href = "", children }) => href.startsWith("/")
    ? <Link href={href}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  ul: ({ children }) => <ul className={s.list}>{children}</ul>,
  ol: ({ children }) => <ol className={a.steps}>{children}</ol>,
  h3: ({ children }) => <h3 className={a.question}>{children}</h3>,
  table: ({ children }) => <table className={`${s.table} ${a.table}`} role="table">{children}</table>,
};

export default function ArticleText({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[() => (tree) => { prepare(tree as Node); markLead(tree as Node); }]} components={components}>
      {children}
    </Markdown>
  );
}
