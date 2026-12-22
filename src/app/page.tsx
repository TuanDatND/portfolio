"use client";

import { useCallback, useEffect, useState } from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsBento } from "@/components/ProjectsBento";
import { ExperienceSection } from "@/components/ExperienceSection";
import { EngineeringCraft } from "@/components/EngineeringCraft";
import { StatsAndFooter } from "@/components/StatsAndFooter";

export default function HomePage() {
  const [ready, setReady] = useState(false);

  const handleLoaded = useCallback(() => {
    setReady(true);
  }, []);

  // Scroll reveal for all .rv elements
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".rv");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -80px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader onDone={handleLoaded} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <ProjectsBento />
        <ExperienceSection />
        <EngineeringCraft />
        <StatsAndFooter />
      </main>
    </>
  );
}
