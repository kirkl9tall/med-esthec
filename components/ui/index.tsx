"use client";
import type { ComponentProps, ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL, track } from "@/lib/site";
import s from "./ui.module.css";

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

export function Wrap({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx(s.wrap, className)} {...rest} />;
}

interface ButtonStyle {
  variant?: "solid" | "alt";
  small?: boolean;
  full?: boolean;
  className?: string;
}
const buttonClass = ({ variant, small, full, className }: ButtonStyle) =>
  cx(s.btn, variant === "alt" && s.alt, small && s.small, full && s.full, className);

export function ButtonLink({ variant, small, full, className, ...rest }: ButtonStyle & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, small, full, className })} {...rest} />;
}

export function Button({ variant, small, full, className, ...rest }: ButtonStyle & ComponentProps<"button">) {
  return <button className={buttonClass({ variant, small, full, className })} {...rest} />;
}

/** Link to the online booking system. Always reports the `book_appointment` event. */
export function BookingButton({ children, events = [], ...style }: ButtonStyle & { children: ReactNode; events?: string[] }) {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={buttonClass(style)}
      onClick={() => track("book_appointment", ...events)}>
      {children}
    </a>
  );
}

/** Phone link. Always reports the `click_phone_call` event. */
export function PhoneLink({ children = PHONE_LABEL, className }: { children?: ReactNode; className?: string }) {
  return <a href={PHONE_HREF} className={className} onClick={() => track("click_phone_call")}>{children}</a>;
}

/** Phone link that looks like the second button. */
export function PhoneButton({ children }: { children?: ReactNode }) {
  return <PhoneLink className={buttonClass({ variant: "alt" })}>{children}</PhoneLink>;
}

export function Card({ tone = "sage", as: Tag = "div", className, ...rest }:
  { tone?: "sage" | "white"; as?: "div" | "article" } & ComponentProps<"div">) {
  return <Tag className={cx(s.card, s[tone], className)} {...rest} />;
}

export function Price({ children }: { children: ReactNode }) {
  return <strong className={s.price}>{children}</strong>;
}

/* Leaf pairs from the bottom up: shape, x, y, angle of the dark leaf, angle of the light leaf */
const LEAVES: [string, number, number, number, number][] = [
  ["M0 0C26 -22 65 -21 86 0C65 14 26 16 0 0Z", 42, 346, -128, -40],
  ["M0 0C24 -21 61 -19 81 0C61 13 24 15 0 0Z", 51, 289, -120, -32],
  ["M0 0C23 -20 56 -18 75 0C56 12 23 14 0 0Z", 68, 234, -112, -24],
  ["M0 0C21 -18 52 -17 70 0C52 11 21 13 0 0Z", 93, 183, -103, -15],
  ["M0 0C19 -17 48 -15 64 0C48 10 19 12 0 0Z", 126, 135, -95, -7],
  ["M0 0C18 -15 44 -14 59 0C44 9 18 11 0 0Z", 167, 90, -88, 0],
];

/** Decorative branch. Set `--leaf` in CSS to change its colour. */
export function Leaf({ className }: { className?: string }) {
  return (
    <svg className={cx(s.leaf, className)} viewBox="0 0 300 420" aria-hidden="true">
      <path className={s.stem} d="M40 410Q30 176 240 30" />
      {LEAVES.map(([d, x, y, dark, light]) => (
        <g key={y}>
          <path d={d} transform={`translate(${x} ${y}) rotate(${dark})`} />
          <path d={d} transform={`translate(${x} ${y}) rotate(${light})`} opacity="0.72" />
        </g>
      ))}
      <path d="M0 0C16 -14 40 -13 53 0C40 8 16 10 0 0Z" transform="translate(216 48) rotate(-41)" />
    </svg>
  );
}

/** Photo inside the open circle of the MedEsthec logo, with a branch. */
export function RingPhoto({ className, alt, ...image }: ImageProps) {
  return (
    <div className={cx(s.ringPhoto, className)}>
      <svg className={s.ring} viewBox="0 0 600 600" aria-hidden="true">
        <path pathLength="1" d="M46 409A277 277 0 0 1 526 138" />
        <path pathLength="1" d="M554 191A277 277 0 0 1 104 496" />
      </svg>
      <Image alt={alt} {...image} />
      <Leaf className={s.ringLeaf} />
    </div>
  );
}

export function RoundPhoto({ className, alt, ...image }: ImageProps) {
  return <Image alt={alt} className={cx(s.round, className)} {...image} />;
}

export interface FaqItem { q: string; a: string }

/** `headings`: questions are h3 titles and all answers start closed (FAQ page). */
export function Faq({ items, headings, className }: { items: FaqItem[]; headings?: boolean; className?: string }) {
  return (
    <div className={cx(s.faq, className)}>
      {items.map((item, i) => (
        <details key={item.q} open={!headings && i === 0}>
          <summary>{headings ? <h3>{item.q}</h3> : item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
