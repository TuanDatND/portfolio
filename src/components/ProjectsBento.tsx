"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Lock, X } from "lucide-react";
import { PROJECTS, PROFILE, type Project } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

export function ProjectsBento() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="work" className="scroll-mt-24 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="rv flex items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <i className="w-8 h-px bg-[#262626]" />
              <span className="eyebrow">Selected Systems</span>
            </div>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal leading-[1.05] tracking-[-0.02em]">
              Featured <em className="font-disp">architecture</em>
            </h2>
            <p className="text-[#8a8a8a] text-sm md:text-base mt-3 max-w-md">
              Production backends and distributed systems engineered for concurrency,
              fault tolerance, and measurable latency.
            </p>
          </div>

          <span className="ring-glow hidden md:inline-flex shrink-0">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] border border-[#222] px-6 py-3 text-sm text-[#f5f5f5]"
            >
              All repos on GitHub →
            </a>
          </span>
        </div>

        {/* Asymmetric 12-col Bento Grid matching reference 7/5 + 5/7 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project) => {
            const isWide = project.span === "c7";
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className={`rv group relative overflow-hidden rounded-[24px] border border-[#1f1f1f] bg-[#121212] cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#89AACC]/60 ${
                  isWide
                    ? "md:col-span-7 aspect-[4/3] md:aspect-[16/11]"
                    : "md:col-span-5 aspect-[4/3] md:aspect-square"
                }`}
              >
                {/* Cosmic gradient layer */}
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: project.accentGradient }}
                />
                <div className="absolute inset-0 halftone pointer-events-none" />

                {/* Card Content Layer */}
                <div className="relative z-10 h-full flex flex-col justify-between p-5 md:p-6">
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#89AACC]">
                        {project.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-medium text-[#f5f5f5] mt-0.5">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono-code text-[11px] text-[#a3a3a3] bg-black/45 border border-white/10 rounded-full px-3 py-1 shrink-0">
                      {project.period}
                    </span>
                  </div>

                  {/* Embedded Architecture SVG */}
                  <div className="my-2 flex-1 flex items-center justify-center overflow-hidden">
                    <ArchitectureDiagram
                      projectId={project.id}
                      className="w-full h-full max-h-[220px] md:max-h-[250px] object-contain opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Bottom Key Metrics Strip */}
                  <div className="flex flex-wrap items-center gap-2">
                    {project.metrics.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px]"
                      >
                        <span className="font-mono-code font-medium text-[#f5f5f5]">
                          {m.value}
                        </span>
                        <span className="text-[#9ca3af] hidden sm:inline">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Signature Frosted Hover Overlay */}
                <div className="absolute inset-0 z-20 bg-[#0a0a0a]/75 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center p-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <p className="text-xs md:text-sm text-[#cfcfcf] max-w-sm leading-relaxed">
                      {project.tagline}
                    </p>
                    <span className="relative inline-block rounded-full p-[2px]">
                      <span className="absolute inset-0 rounded-full accent-grad" />
                      <span className="relative block bg-white text-[#111] rounded-full px-5 py-2.5 text-sm font-medium">
                        Inspect — <em className="font-disp text-base">{project.title}</em>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[9000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] border border-white/15 bg-[#0f1014] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="p-6 md:p-8 border-b border-white/10"
              style={{ background: selected.accentGradient }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-widest text-[#89AACC]">
                    {selected.category} · {selected.period}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-normal mt-1.5 text-[#f5f5f5]">
                    {selected.title}{" "}
                    <span className="font-disp text-[#b9d0e8]">— {selected.subtitle}</span>
                  </h3>
                  <p className="text-sm text-[#b3b3b3] mt-2">{selected.role}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="rounded-full p-2 bg-black/50 border border-white/15 text-[#d4d4d4] hover:text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                {selected.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 p-3"
                  >
                    <div className="font-mono-code text-lg font-medium text-[#f5f5f5]">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-[#9ca3af] mt-0.5 leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-7">
              <div className="rounded-2xl border border-white/10 bg-[#090b10] p-4">
                <p className="eyebrow mb-3">System Flow Diagram</p>
                <ArchitectureDiagram
                  projectId={selected.id}
                  className="w-full max-h-[260px] mx-auto"
                />
              </div>

              <div>
                <p className="eyebrow mb-3">Engineering Highlights</p>
                <ul className="space-y-3 text-sm text-[#d4d4d4] leading-relaxed">
                  {selected.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="font-mono-code text-[#89AACC] text-xs mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow mb-3">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code text-xs rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[#d4d4d4]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                {selected.github ? (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] text-[#0a0a0a] hover:bg-[#89AACC] transition-colors px-5 py-2.5 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    View Source on GitHub
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-mono-code text-[#a3a3a3]">
                    <Lock className="w-3.5 h-3.5 text-[#f5a05a]" />
                    {selected.repoNote ?? "Private Production Repository"}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-xs font-mono-code text-[#8a8a8a] hover:text-white transition-colors cursor-pointer"
                >
                  Press ESC to close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
