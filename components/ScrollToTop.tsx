"use client";
import { useState, useEffect } from "react";
import s from "./ScrollToTop.module.css";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth or instant is decided by scroll-behavior in globals.css (reduced motion).
  const scrollUp = () => window.scrollTo({ top: 0 });

  return (
      <button
        type="button"
        className={`${s.btn}${visible ? "" : ` ${s.hidden}`}`}
        onClick={scrollUp}
        aria-label="Nach oben"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M9 14V4M9 4L4 9M9 4L14 9" stroke="white" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
  );
}
