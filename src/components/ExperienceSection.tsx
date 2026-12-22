"use client";

import { useState } from "react";
import { Award, ChevronDown, GraduationCap, Briefcase } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from "@/data/portfolio";

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>("fangpub");

  return (
    <section id="experience" className="scroll-mt-24 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="rv flex items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <i className="w-8 h-px bg-[#262626]" />
              <span className="eyebrow">Experience &amp; Background</span>
            </div>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal leading-[1.05] tracking-[-0.02em]">
              Work &amp; <em className="font-disp">education</em>
            </h2>
            <p className="text-[#8a8a8a] text-sm md:text-base mt-3 max-w-md">
              Hands-on production backend engineering, Multi-AZ AWS cloud operations,
              and Software Engineering studies at FPT University.
            </p>
          </div>

          <span className="ring-glow hidden md:inline-flex shrink-0">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] border border-[#222] px-6 py-3 text-sm text-[#f5f5f5]"
            >
              LinkedIn Profile ↗
            </a>
          </span>
        </div>

        {/* Pill-inspired Expandable Rows */}
        <div className="flex flex-col gap-4">
          {EXPERIENCES.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rv border border-[#1f1f1f] transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "rounded-[32px] bg-[#141414]"
                    : "rounded-[40px] sm:rounded-[999px] bg-[#141414]/45 hover:bg-[#141414]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center gap-4 sm:gap-6 p-4 sm:p-5 text-left cursor-pointer"
                >
                  {/* Circular Gradient Avatar */}
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full shrink-0 grid place-items-center border border-white/10"
                    style={{ background: item.accentGradient }}
                  >
                    {item.type === "work" ? (
                      <Briefcase className="w-5 h-5 text-white/90" />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-white/90" />
                    )}
                  </div>

                  {/* Middle Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-xl font-normal text-[#f5f5f5] leading-snug">
                        {item.organization}
                      </h3>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#89AACC]/30 bg-[#89AACC]/10 text-[#89AACC]">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#9ca3af] mt-0.5 truncate">
                      {item.role}
                      {item.product ? ` · ${item.product}` : ""}
                    </p>
                  </div>

                  {/* Right Metadata + Chevron */}
                  <div className="flex items-center gap-3 sm:gap-6 pr-2 shrink-0 text-right">
                    <div className="hidden sm:flex flex-col items-end text-xs sm:text-sm text-[#8a8a8a] font-mono-code">
                      <span>{item.period}</span>
                      <span className="text-[11px] text-[#666]">{item.location}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8a8a8a] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#f5f5f5]" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Content */}
                {isOpen && (
                  <div className="px-5 sm:px-8 pb-7 pt-2 border-t border-white/[0.06] space-y-5">
                    <div className="sm:hidden flex items-center justify-between text-xs font-mono-code text-[#8a8a8a]">
                      <span>{item.period}</span>
                      <span>{item.location}</span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[#d4d4d4] leading-relaxed">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-code text-[11px] rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[#b3b3b3]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Certifications & Honors Strip */}
        <div className="rv mt-12 pt-10 border-t border-[#1c1c1c]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#89AACC]" />
              <span className="eyebrow">Certifications &amp; Honors</span>
            </div>
            <span className="font-mono-code text-xs text-[#8a8a8a]">
              {PROFILE.education.languages}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl border border-[#1f1f1f] bg-[#111113] px-4 py-3.5 hover:border-[#89AACC]/35 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono-code text-[#89AACC] mb-1.5">
                  <span>{cert.issuer}</span>
                  <span>{cert.year}</span>
                </div>
                <p className="text-sm text-[#e5e5e5] leading-snug">{cert.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
