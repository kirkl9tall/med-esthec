"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingAppointmentBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show the floating bar after scrolling a bit
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "click_book_aesthetic_consultation");
    }
  };

  return (
    <>
      <style>{`
        .floating-bar {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) translateY(100px);
          background: rgba(30, 45, 30, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 12px 24px;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          z-index: 999;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .floating-bar.visible {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
        }

        .floating-btn {
          color: white;
          text-decoration: none;
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 14px;
          letter-spacing: 0.05em;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .floating-btn:hover {
          color: var(--rosedark, #e8c4b8);
        }

        @media (max-width: 600px) {
          .floating-bar {
            bottom: 16px;
            width: calc(100% - 32px);
            justify-content: center;
            padding: 16px;
          }
        }
      `}</style>
      <div className={`floating-bar ${isVisible ? "visible" : ""}`}>
        <Link href="/kontakt" onClick={handleClick} className="floating-btn">
          Jetzt Beratungstermin buchen
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </Link>
      </div>
    </>
  );
}
