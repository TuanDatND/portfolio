"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Systems" },
  { id: "experience", label: "Experience" },
  { id: "craft", label: "Stack" },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const y = window.scrollY + window.innerHeight / 3;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) {
          current = item.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-[#141414]/90 p-1.5 sm:p-2 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.45)]" : ""
        }`}
      >
        <a
          href="#home"
          aria-label="Back to top"
          className="w-9 h-9 rounded-full p-[2px] accent-grad grid place-items-center transition-transform duration-300 hover:scale-110"
        >
          <span className="w-full h-full rounded-full bg-[#0a0a0a] grid place-items-center font-disp text-[14px] text-[#f5f5f5]">
            {PROFILE.monogram}
          </span>
        </a>

        <span className="hidden sm:block w-px h-5 bg-[#242424] mx-1.5" />

        <div className="flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm transition-colors ${
                active === item.id
                  ? "text-[#f5f5f5] bg-white/10"
                  : "text-[#8a8a8a] hover:text-[#f5f5f5] hover:bg-white/5"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <span className="hidden sm:block w-px h-5 bg-[#242424] mx-1.5" />

        <span className="ring-glow ml-1">
          <a
            href="#contact"
            className="block rounded-full bg-[#141414] px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-[#f5f5f5]"
          >
            Say hi ↗
          </a>
        </span>
      </div>
    </nav>
  );
}
