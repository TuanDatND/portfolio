"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import { CRAFT_PILLARS, PROFILE, type CraftPillar } from "@/data/portfolio";

export function EngineeringCraft() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState<CraftPillar | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || !pinRef.current || !col1Ref.current || !col2Ref.current) {
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: pinRef.current,
        pinSpacing: false,
      });

      const isDesktop = window.matchMedia("(min-width: 768px)");

      gsap.to(col1Ref.current, {
        y: () => -(isDesktop.matches ? 260 : 110),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(col2Ref.current, {
        y: () => -(isDesktop.matches ? 500 : 210),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePillar(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const leftCards = CRAFT_PILLARS.filter((_, i) => i % 2 === 0);
  const rightCards = CRAFT_PILLARS.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative min-h-[240vh] md:min-h-[260vh] overflow-hidden"
    >
      {/* Pinned Center Header */}
      <div
        ref={pinRef}
        className="h-screen flex items-center justify-center text-center relative z-10 px-6 pointer-events-none"
      >
        <div className="max-w-lg pointer-events-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <i className="w-8 h-px bg-[#262626]" />
            <span className="eyebrow">Engineering Craft</span>
            <i className="w-8 h-px bg-[#262626]" />
          </div>
          <h2 className="text-[clamp(36px,5.2vw,66px)] font-normal leading-[1.05] tracking-[-0.02em]">
            Technical <em className="font-disp">arsenal</em>
          </h2>
          <p className="text-[#8a8a8a] text-sm md:text-base mt-3 mb-7 max-w-sm mx-auto">
            Six core backend &amp; cloud disciplines powering reliable, concurrent
            JVM services. Click any card to inspect.
          </p>
          <span className="ring-glow">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#0a0a0a]/90 px-6 py-3 text-sm text-[#f5f5f5]"
            >
              Follow on GitHub ↗
            </a>
          </span>
        </div>
      </div>

      {/* Parallax 2-Column Floating Cards */}
      <div className="absolute inset-x-0 top-0 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 gap-6 sm:gap-12 md:gap-44 px-4 md:px-10 pt-24">
          {/* Left Column */}
          <div ref={col1Ref} className="flex flex-col gap-12 md:gap-16">
            {leftCards.map((pillar) => (
              <PillarCard
                key={pillar.id}
                pillar={pillar}
                align="right"
                onSelect={setActivePillar}
              />
            ))}
          </div>

          {/* Right Column */}
          <div ref={col2Ref} className="flex flex-col gap-12 md:gap-16 pt-40 md:pt-60">
            {rightCards.map((pillar) => (
              <PillarCard
                key={pillar.id}
                pillar={pillar}
                align="left"
                onSelect={setActivePillar}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pillar Lightbox Modal */}
      {activePillar && (
        <div
          className="fixed inset-0 z-[9000] bg-black/85 backdrop-blur-md grid place-items-center p-5"
          onClick={() => setActivePillar(null)}
        >
          <div
            className="w-full max-w-lg rounded-[26px] border border-white/15 p-7 md:p-8 relative shadow-2xl"
            style={{ background: activePillar.gradient }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePillar(null)}
              aria-label="Close"
              className="absolute top-5 right-5 rounded-full p-2 bg-black/50 border border-white/15 text-[#d4d4d4] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono-code text-xs text-[#89AACC]">
              PILLAR {activePillar.number}
            </span>
            <h3 className="text-2xl md:text-3xl font-normal text-[#f5f5f5] mt-1">
              {activePillar.title}
            </h3>
            <p className="font-mono-code text-xs text-[#a8c5e3] mt-1">
              {activePillar.subtitle}
            </p>

            <p className="text-sm text-[#d4d4d4] leading-relaxed mt-5">
              {activePillar.description}
            </p>

            <div className="mt-5 rounded-xl bg-black/45 border border-white/10 px-4 py-3 text-xs font-mono-code text-[#86efac]">
              Proof: {activePillar.proof}
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              {activePillar.skills.map((s) => (
                <span
                  key={s}
                  className="font-mono-code text-xs rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[#f5f5f5]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PillarCard({
  pillar,
  align,
  onSelect,
}: {
  pillar: CraftPillar;
  align: "left" | "right";
  onSelect: (p: CraftPillar) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(pillar)}
      style={{
        background: pillar.gradient,
        transform: `rotate(${pillar.rotation}deg)`,
      }}
      className={`pointer-events-auto group aspect-square max-w-[300px] w-full rounded-[22px] border border-white/15 p-4 sm:p-6 text-left flex flex-col justify-between cursor-pointer transition-transform duration-300 hover:!rotate-0 hover:scale-[1.04] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${
        align === "right" ? "ml-auto" : "mr-auto"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-[11px] text-[#89AACC]">
          {pillar.number}
        </span>
        <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/60 group-hover:text-white transition-colors">
          Inspect ↗
        </span>
      </div>

      <div>
        <h3 className="text-base sm:text-xl font-medium text-[#f5f5f5] leading-tight">
          {pillar.title}
        </h3>
        <p className="font-mono-code text-[10px] sm:text-[11px] text-[#a9c3df] mt-1.5 line-clamp-2">
          {pillar.subtitle}
        </p>
      </div>

      <div className="hidden sm:flex flex-wrap gap-1.5">
        {pillar.skills.slice(0, 3).map((s) => (
          <span
            key={s}
            className="font-mono-code text-[10px] rounded-full bg-black/45 border border-white/10 px-2.5 py-0.5 text-[#d4d4d4]"
          >
            {s}
          </span>
        ))}
      </div>
    </button>
  );
}
