"use client";
import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <style>{`
        .scroll-top {
          position: fixed;
          bottom: 32px;
          right: 32px;
          width: 48px;
          height: 48px;
          background: var(--sage);
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 500;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          transition: opacity 0.3s, transform 0.3s, background 0.2s;
        }
        .scroll-top:hover { background: var(--rosedark); transform: translateY(-3px); }
        .scroll-top.hidden { opacity: 0; pointer-events: none; transform: translateY(12px); }
        @media (max-width: 600px) {
          .scroll-top { bottom: 20px; right: 20px; width: 42px; height: 42px; }
        }
      `}</style>
      <button
        className={`scroll-top${visible ? "" : " hidden"}`}
        onClick={scrollUp}
        aria-label="Scroll to top"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 14V4M9 4L4 9M9 4L14 9" stroke="white" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </>
  );
}
