"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy, Mail } from "lucide-react";
import { PROFILE, STATS } from "@/data/portfolio";
import { CosmicVideo } from "@/components/CosmicVideo";

export function StatsAndFooter() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const tween = gsap.to(marqueeRef.current, {
      xPercent: -50,
      duration: 110,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const marqueeText = Array.from({ length: 8 })
    .map(() => "JAVA BACKEND · DISTRIBUTED SYSTEMS · CLOUD NATIVE • ")
    .join("");

  return (
    <>
      {/* Benchmark & Production Stats */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center border-y border-[#1f1f1f] py-14">
            {STATS.map((stat) => (
              <div key={stat.label} className="rv">
                <b className="block font-disp font-normal text-[clamp(56px,8vw,96px)] leading-none text-[#f5f5f5]">
                  {stat.value}
                </b>
                <span className="eyebrow block mt-3.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cosmic Footer */}
      <footer id="contact" className="relative overflow-hidden pt-16 md:pt-24 pb-10 md:pb-12">
        <div className="absolute inset-0 cosmic-mesh scale-y-[-1] opacity-75 pointer-events-none" />
        <CosmicVideo flipped />
        <div className="absolute inset-0 bg-black/60 pointer-events-none z-[4]" />

        <div className="relative z-10">
          {/* Infinite Editorial Marquee */}
          <div className="overflow-hidden whitespace-nowrap mb-14">
            <div
              ref={marqueeRef}
              className="inline-block will-change-transform font-disp text-[clamp(44px,8vw,112px)] text-[#f5f5f5]/90"
            >
              {marqueeText}
            </div>
          </div>

          {/* Email CTA with 1-Click Copy + Mailto */}
          <div className="text-center mb-20 px-5">
            <p className="eyebrow mb-4">Let&apos;s build reliable systems together</p>
            <div className="inline-flex flex-wrap items-center justify-center gap-3">
              <span className="ring-glow">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#f5f5f5] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f5f5f5] transition-colors px-7 py-3.5 text-sm sm:text-base font-medium cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {PROFILE.email}
                    </>
                  )}
                </button>
              </span>

              <span className="ring-glow">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PROFILE.email
                  )}&su=${encodeURIComponent("Java Backend Internship — Tuan Dat")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2c2c2c] bg-[#0a0a0a]/90 text-[#f5f5f5] px-5 py-3.5 text-sm"
                >
                  <Mail className="w-4 h-4 text-[#89AACC]" />
                  Compose in Gmail ↗
                </a>
              </span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="flex flex-wrap items-center justify-between gap-5 text-sm text-[#8a8a8a] border-t border-white/10 pt-7">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#f5f5f5] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#f5f5f5] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#f5f5f5] transition-colors font-mono-code text-xs"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-[#d4d4d4]">
                <i className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot" />
                <span>{PROFILE.availability}</span>
              </div>
            </div>

            <div className="mt-6 text-xs text-[#5c5c5c] flex flex-wrap justify-between gap-2">
              <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
