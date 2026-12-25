"use client";
import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Lang } from "./NavBar";

export default function BeforeAfterSlider({ lang }: { lang: Lang }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const beforeLabel = lang === "en" ? "Before" : "Vorher";
  const afterLabel = lang === "en" ? "After" : "Nachher";

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(2, Math.min(98, pct));
    setPosition(pct);
  }, []);

  const onMouseDown = () => { dragging.current = true; };
  const onMouseMove = (e: React.MouseEvent) => { if (dragging.current) updatePosition(e.clientX); };
  const onMouseUp = () => { dragging.current = false; };
  const onTouchStart = () => { dragging.current = true; };
  const onTouchMove = (e: React.TouchEvent) => { if (dragging.current) updatePosition(e.touches[0].clientX); };
  const onTouchEnd = () => { dragging.current = false; };

  return (
    <>
      <style>{`
        .ba-wrap {
          position: relative; width: 100%; height: 100%;
          overflow: hidden; cursor: ew-resize; user-select: none;
        }
        .ba-img-after {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: center 30%;
          display: block; pointer-events: none;
        }
        .ba-img-before {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: center 30%;
          display: block; pointer-events: none;
        }
        .ba-divider {
          position: absolute; top: 0; bottom: 0; width: 2px;
          background: white; transform: translateX(-50%);
          z-index: 10; pointer-events: none;
        }
        .ba-handle {
          position: absolute; top: 50%; transform: translate(-50%, -50%);
          width: 52px; height: 52px; background: white; border-radius: 50%;
          z-index: 11; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 2px 16px rgba(0,0,0,0.3); pointer-events: none;
        }
        .ba-label {
          position: absolute; bottom: 16px;
          font-family: 'DM Sans', sans-serif; font-size: 11px;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: white; background: rgba(0,0,0,0.5);
          padding: 5px 12px; border-radius: 2px;
          z-index: 12; pointer-events: none;
        }
      `}</style>

      <div
        ref={containerRef}
        className="ba-wrap"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <Image className="ba-img-after" src="/prp-after.webp" alt={afterLabel} width={940} height={1080} priority sizes="(max-width: 960px) 100vw, 50vw" />

        <Image
          className="ba-img-before"
          src="/prp-before.webp"
          alt={beforeLabel}
          width={960} height={1080} priority sizes="(max-width: 960px) 100vw, 50vw"
          style={{ clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)` }}
        />

        <div className="ba-divider" style={{ left: `${position}%` }} />

        <div className="ba-handle" style={{ left: `${position}%` }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M8 12H16M8 12L5 9M8 12L5 15M16 12L19 9M16 12L19 15"
              stroke="#4a5e4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <span className="ba-label" style={{ left: 16 }}>{beforeLabel}</span>
        <span className="ba-label" style={{ right: 16 }}>{afterLabel}</span>
      </div>
    </>
  );
}
