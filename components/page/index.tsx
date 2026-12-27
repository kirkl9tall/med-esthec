"use client";
import { Children, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { BookingButton, Card, Leaf, Price, RingPhoto, RoundPhoto, Wrap } from "@/components/ui";
import { PHOTOS, isWhole, roundPhoto, type PhotoSrc } from "@/lib/photos";
import { useLang } from "@/lib/stored";
import s from "./page.module.css";

export interface TextItem { title: string; desc: string; price?: string }
export interface Fact { label: string; val: string }

/** Menu, content and footer for a page whose content exists in German only. */
export function GermanPage({ children }: { children: ReactNode }) {
  const [lang, setLang] = useLang();
  return (
    <>
      <NavBar lang={lang} setLang={setLang} />
      <main lang="de">{children}</main>
      <Footer lang={lang} />
    </>
  );
}

interface CrumbsProps {
  current: string;
  /** Page between the home page and this one; null if there is none */
  parent?: { label: string; href: string } | null;
}

export function Crumbs({ current, parent = { label: "Behandlungen", href: "/behandlungen" } }: CrumbsProps) {
  return (
    <nav className={s.crumbs} aria-label="Breadcrumb">
      <Link href="/">Startseite</Link> / {parent && <><Link href={parent.href}>{parent.label}</Link> / </>}<span aria-current="page">{current}</span>
    </nav>
  );
}

interface HeroProps {
  /** Breadcrumb or back link */
  top?: ReactNode;
  tag: string;
  title: string;
  photo?: { src: PhotoSrc; alt: string };
  caption?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ top, tag, title, photo, caption, actions, children }: HeroProps) {
  const text = (
    <div className={s.heroText}>
      {top}
      <p className={s.tag}>{tag}</p>
      <h1>{title}</h1>
      {children}
      {actions && <div className={s.actions}>{actions}</div>}
    </div>
  );
  if (!photo) {
    return (
      <section className={`${s.hero} ${s.plain}`}>
        <Leaf className={s.heroLeaf} />
        <Wrap>{text}</Wrap>
      </section>
    );
  }
  return (
    <section className={s.hero}>
      <Wrap className={s.heroGrid}>
        {text}
        <figure className={s.photo}>
          {isWhole(photo.src) ? (
            <Image className={s.wholePhoto} src={photo.src} alt={photo.alt} preload
              width={PHOTOS[photo.src].width} height={PHOTOS[photo.src].height} sizes="(max-width: 900px) 90vw, 520px" />
          ) : (
            // sizes: wider than the circle, because the sides of the photo are cropped
            <RingPhoto {...roundPhoto(photo.src)} alt={photo.alt} preload sizes="(max-width: 900px) 120vw, 800px" />
          )}
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </Wrap>
    </section>
  );
}

/** Article with the facts column next to it (below it on phones). */
export function PageBody({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <Wrap className={s.body}>
      <article className={s.article}>{children}</article>
      <aside className={s.aside}>{aside}</aside>
    </Wrap>
  );
}

export function CardGrid({ items, children }: { items?: TextItem[]; children?: ReactNode }) {
  return (
    <div className={s.cards}>
      {items?.map((item) => (
        <Card key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          {item.price && <Price>{item.price}</Price>}
        </Card>
      ))}
      {children}
    </div>
  );
}

export function Steps({ items }: { items: TextItem[] }) {
  return (
    <ol className={s.steps}>
      {items.map((step, i) => (
        <li key={step.title}>
          <span className={s.number}>0{i + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DoctorCard({ alt, role, children }: { alt: string; role: string; children: ReactNode }) {
  return (
    <div className={s.doctor}>
      <RoundPhoto {...roundPhoto("/doc2.webp")} alt={alt} sizes="132px" />
      <div>
        <h3>Dipl. Arzt Awad Abuawad</h3>
        <p className={s.tag}>{role}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <ul className={s.tags}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function FactsCard({ title, facts, book, note }: { title: string; facts: Fact[]; book: string; note?: string }) {
  return (
    <Card>
      <h2>{title}</h2>
      <dl className={s.facts}>
        {facts.map(({ label, val }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{val.includes("CHF") ? <Price>{val}</Price> : val}</dd>
          </div>
        ))}
      </dl>
      <BookingButton full>{book}</BookingButton>
      {note && <p className={s.sideNote}>{note}</p>}
    </Card>
  );
}

export function SideBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={s.sideBox}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

/** Table that turns into one block per row on phones. The first column names the row. */
export function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table className={s.table} role="table">
      <thead role="rowgroup">
        <tr role="row">{head.map((name) => <th key={name} role="columnheader" scope="col">{name}</th>)}</tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row, r) => (
          <tr key={r} role="row">
            {Children.map(row, (cell, i) => <td role="cell" data-label={head[i]}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
