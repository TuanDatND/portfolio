"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CosmicVideo } from "@/components/CosmicVideo";

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle cosmic starfield + soft drifting particles (self-hosted, zero external video dependency)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.12,
      a: Math.random() * 0.55 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 210, 236, ${s.a})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Rotating role text
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  // GSAP entrance timeline once preloader finishes
  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-name",
        { opacity: 0, y: 46 },
        { opacity: 1, y: 0, duration: 1.1, delay: 0.05 }
      ).fromTo(
        ".hero-blur",
        { opacity: 0, filter: "blur(10px)", y: 18 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.9, stagger: 0.09 },
        0.22
      );
    }, heroRef);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen min-h-[680px] overflow-hidden flex items-center justify-center text-center px-5"
    >
      {/* Seamless dual-video crossfade loop + fallback mesh */}
      <div className="absolute inset-0 cosmic-mesh" />
      <CosmicVideo />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35 z-[3]"
      />
      <div className="absolute inset-0 bg-black/20 pointer-events-none z-[4]" />
      <div className="absolute left-0 right-0 bottom-0 h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-[5]" />

      <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
        <p className="eyebrow hero-blur opacity-0 mb-7">
          {PROFILE.eyebrow}
        </p>

        <h1 className="hero-name font-disp font-normal opacity-0 text-[clamp(62px,12vw,132px)] leading-[0.9] tracking-[-0.025em] mb-6 text-[#f5f5f5]">
          {PROFILE.displayName}
        </h1>

        <p className="hero-blur opacity-0 text-[clamp(18px,2.4vw,24px)] text-[#d4d4d4] mb-4">
          A{" "}
          <span
            key={roleIndex}
            className="font-disp text-[#f5f5f5] inline-block animate-role-in"
          >
            {PROFILE.roles[roleIndex]}
          </span>{" "}
          based in Ho Chi Minh City.
        </p>

        <p className="hero-blur opacity-0 text-sm md:text-base text-[#949494] max-w-xl leading-relaxed mb-10">
          {PROFILE.bio}
        </p>

        <div className="hero-blur opacity-0 inline-flex flex-wrap items-center justify-center gap-3.5">
          <span className="ring-glow">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f5f5f5] transition-colors px-7 py-3.5 text-sm font-medium"
            >
              Explore Systems
            </a>
          </span>

          <span className="ring-glow">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#0a0a0a]/90 text-[#f5f5f5] px-7 py-3.5 text-sm"
            >
              Reach out
              <ArrowUpRight className="w-4 h-4 text-[#89AACC]" />
            </a>
          </span>
        </div>

        <div className="hero-blur opacity-0 mt-7 flex items-center gap-5 text-xs text-[#8a8a8a] font-mono-code">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#f5f5f5] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            github.com/TuanDatND
          </a>
          <span className="text-[#2c2c2c]">•</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#f5f5f5] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            tuandatnguyendinh
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-[11px] text-[#8a8a8a] uppercase tracking-[0.2em]">
        <span>Scroll</span>
        <div className="w-px h-10 bg-[#222] overflow-hidden">
          <i className="block w-full h-1/2 bg-[#f5f5f5] animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
