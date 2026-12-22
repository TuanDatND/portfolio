"use client";

import { useEffect, useRef, useState } from "react";

interface CosmicVideoProps {
  src?: string;
  flipped?: boolean;
  className?: string;
}

const FADE_SECONDS = 1.4;

export function CosmicVideo({
  src = "/cosmic-bg.mp4",
  flipped = false,
  className = "",
}: CosmicVideoProps) {
  const v0Ref = useRef<HTMLVideoElement>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const activeRef = useRef<0 | 1>(0);
  const fadingRef = useRef(false);

  // Track opacity & z-index explicitly so outgoing stays 100% underneath while incoming fades in on top
  const [slotStyle, setSlotStyle] = useState<[string, string]>([
    "opacity-100 z-[2]",
    "opacity-0 z-[1]",
  ]);

  useEffect(() => {
    const videos = [v0Ref.current, v1Ref.current];
    if (!videos[0] || !videos[1]) return;

    videos[0].currentTime = 0;
    videos[0].play().catch(() => {});

    let rafId = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = () => {
      const activeIdx = activeRef.current;
      const nextIdx: 0 | 1 = activeIdx === 0 ? 1 : 0;
      const activeVid = videos[activeIdx];
      const nextVid = videos[nextIdx];

      if (
        activeVid &&
        nextVid &&
        !fadingRef.current &&
        Number.isFinite(activeVid.duration) &&
        activeVid.duration > FADE_SECONDS * 2
      ) {
        const remaining = activeVid.duration - activeVid.currentTime;
        if (remaining <= FADE_SECONDS) {
          fadingRef.current = true;
          nextVid.currentTime = 0;
          nextVid.play().catch(() => {});

          // Incoming fades 0 -> 1 on top (z-2), outgoing stays solid underneath (z-1)
          setSlotStyle(
            nextIdx === 1
              ? ["opacity-100 z-[1]", "opacity-100 z-[2]"]
              : ["opacity-100 z-[2]", "opacity-100 z-[1]"]
          );

          activeRef.current = nextIdx;

          // After incoming is 100% opaque, silently hide & reset outgoing video
          resetTimer = setTimeout(() => {
            activeVid.pause();
            activeVid.currentTime = 0;
            setSlotStyle(
              nextIdx === 1
                ? ["opacity-0 z-[1]", "opacity-100 z-[2]"]
                : ["opacity-100 z-[2]", "opacity-0 z-[1]"]
            );
            fadingRef.current = false;
          }, FADE_SECONDS * 1000);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, []);

  const baseClass = `absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-[1400ms] ease-in-out ${
    flipped ? "scale-y-[-1]" : ""
  } ${className}`;

  return (
    <>
      <video
        ref={v0Ref}
        src={src}
        muted
        playsInline
        preload="auto"
        className={`${baseClass} ${slotStyle[0]}`}
      />
      <video
        ref={v1Ref}
        src={src}
        muted
        playsInline
        preload="auto"
        className={`${baseClass} ${slotStyle[1]}`}
      />
    </>
  );
}
