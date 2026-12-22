"use client";

import { useEffect, useState } from "react";

const WORDS = ["Architect", "Scale", "Ship"];

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("td_loaded")) {
      setVisible(false);
      onDone();
      return;
    }

    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 420);

    let rafId = 0;
    let start: number | null = null;
    const duration = 1250;

    const finish = () => {
      sessionStorage.setItem("td_loaded", "1");
      setFading(true);
      setTimeout(() => {
        setVisible(false);
        onDone();
      }, 480);
    };

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      setProgress(Math.round(pct * 100));
      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(finish, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      clearInterval(wordTimer);
      cancelAnimationFrame(rafId);
    };
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#0a0a0a] transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="eyebrow absolute top-8 left-8">Tuan Dat · Portfolio</div>

      <button
        type="button"
        onClick={() => {
          sessionStorage.setItem("td_loaded", "1");
          setFading(true);
          setTimeout(() => {
            setVisible(false);
            onDone();
          }, 220);
        }}
        className="eyebrow absolute top-8 right-8 hover:text-white transition-colors cursor-pointer"
      >
        Skip →
      </button>

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          key={wordIndex}
          className="font-disp text-[clamp(40px,7vw,76px)] text-[#f5f5f5]/85 animate-role-in"
        >
          {WORDS[wordIndex]}
        </span>
      </div>

      <div className="font-disp not-italic absolute right-8 bottom-10 text-[clamp(56px,9vw,120px)] leading-none tabular-nums text-[#f5f5f5]">
        {String(progress).padStart(3, "0")}
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/10">
        <div
          className="h-full origin-left accent-grad shadow-[0_0_10px_rgba(137,170,204,0.45)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
