"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ReopenModalButton } from "./LinktreeModal";
import { SHOP_URL } from "@/lib/constants";
import { NIGERIA_IMAGES } from "@/lib/nigeria-images";

/** Landscape frames only — the viewport plane is 16:9, portraits crop badly. */
const HERO_STILLS = [
  NIGERIA_IMAGES["nigeria-arrival-car"],
  NIGERIA_IMAGES["nigeria-celebration"],
];

/** Frame 0 is the video; the rest are stills. */
const FRAME_COUNT = HERO_STILLS.length + 1;
const FRAME_MS = 6000;

export default function Hero() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const interval = setInterval(
      () => setFrame((f) => (f + 1) % FRAME_COUNT),
      FRAME_MS
    );
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Mouse parallax
    const handleMouseMove = (e: MouseEvent) => {
      const x = (window.innerWidth / 2 - e.pageX) / 30;
      const y = (window.innerHeight / 2 - e.pageY) / 30;
      canvas.style.transform = `rotateX(${55 + y / 2}deg) rotateZ(${-25 + x / 2}deg)`;
    };

    // Entrance animation
    canvas.style.opacity = "0";
    canvas.style.transform = "rotateX(90deg) rotateZ(0deg) scale(0.8)";

    const timeout = setTimeout(() => {
      canvas.style.transition = "all 2.5s cubic-bezier(0.16, 1, 0.3, 1)";
      canvas.style.opacity = "1";
      canvas.style.transform = "rotateX(55deg) rotateZ(-25deg) scale(1)";
    }, 300);

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-black">
      {/* SVG grain filter */}
      <svg className="absolute w-0 h-0">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      {/* Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[100]"
        style={{ filter: "url(#hero-grain)", opacity: 0.08 }}
      />

      {/* Topographic contour rings */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]">
        <div
          className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%]"
          style={{
            backgroundImage:
              "repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(255,255,255,0.15) 41px, transparent 42px)",
          }}
        />
      </div>

      {/* Interface grid overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6 sm:p-10 md:p-16 flex flex-col justify-between">
        {/* Center title */}
        <div className="flex-1 flex items-center">
          <div className="mix-blend-difference">
            <h1
              className="font-display leading-[0.85] tracking-[-0.02em] text-brand-white"
              style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)" }}
            >
              STRANGE
              <br />
              LOOTS
            </h1>
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="flex justify-end pointer-events-auto">
          <div className="flex items-center gap-3">
            <ReopenModalButton />
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-white text-brand-black px-5 sm:px-8 py-3 sm:py-4 font-heading text-sm sm:text-base tracking-wider hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)",
              }}
            >
              WEAR IT
            </a>
          </div>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "2000px" }}>
        <div
          ref={canvasRef}
          className="relative w-[min(85vw,800px)] aspect-video"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Media layer — video and Nigeria stills cross-fade in place */}
          <div className="absolute inset-0 border border-white/[0.06] overflow-hidden bg-brand-black">
            <video
              src="/strangexrovvideo.mp4"
              autoPlay
              muted
              loop
              playsInline
              className={`absolute inset-0 w-full h-full object-cover brightness-[0.7] transition-opacity duration-[1500ms] ease-in-out ${
                frame === 0 ? "opacity-100" : "opacity-0"
              }`}
            />
            {HERO_STILLS.map((still, i) => (
              <Image
                key={still.src}
                src={still.src}
                alt={still.alt}
                fill
                priority={i === 0}
                placeholder="blur"
                blurDataURL={still.blurDataURL}
                sizes="(max-width: 900px) 85vw, 800px"
                quality={78}
                className={`object-cover brightness-[0.7] transition-opacity duration-[1500ms] ease-in-out ${
                  frame === i + 1 ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Warm overlay for depth */}
          <div
            className="absolute inset-0 bg-brand-red/[0.06] mix-blend-overlay pointer-events-none"
            style={{ transform: "translateZ(15px)" }}
          />

          {/* Contour lines floating above */}
          <div
            className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(255,255,255,0.03) 41px, transparent 42px)",
              transform: "translateZ(120px)",
            }}
          />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div
          className="w-px h-14"
          style={{
            background: "linear-gradient(to bottom, var(--gold), transparent)",
            animation: "hero-flow 2s infinite ease-in-out",
          }}
        />
      </div>
    </section>
  );
}
