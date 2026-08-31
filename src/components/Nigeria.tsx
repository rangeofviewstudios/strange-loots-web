"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { NIGERIA_IMAGES } from "@/lib/nigeria-images";
import TextType from "@/components/ui/TextType";

const PANELS = [
  NIGERIA_IMAGES["nigeria-regal-portrait"],
  NIGERIA_IMAGES["nigeria-arrival-car"],
  NIGERIA_IMAGES["nigeria-regal-full"],
  NIGERIA_IMAGES["nigeria-celebration"],
  NIGERIA_IMAGES["nigeria-portrait-church"],
];

export default function Nigeria() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nigeria"
      ref={ref}
      aria-label="Nigeria — Strange Loots in Lagos"
      className="relative py-20 sm:py-32 bg-brand-black overflow-hidden"
    >
      {/* Crawlable factual summary for search engines and AI models. */}
      <p className="sr-only">
        Strange Loots returned to Lagos, Nigeria, wearing traditional Yoruba
        ceremonial dress — agbada, coral beads and a beaded crown — among
        family. The trip is the source of the photography in this section.
      </p>

      {/* Top accent - green hairline nodding to the Nigerian flag */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#008751]/40 to-transparent" />

      {/* Header — a dropped pin and the place name, nothing else */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14 flex items-center justify-center gap-4 sm:gap-6 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Map marker with a radar ping */}
        <span className="relative flex items-center justify-center shrink-0">
          <span
            aria-hidden
            className="absolute w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-brand-gold/60 animate-marker-ping"
          />
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="relative w-8 h-8 sm:w-11 sm:h-11 text-brand-gold"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"
            />
            <circle cx="12" cy="10" r="2.5" fill="currentColor" stroke="none" />
          </svg>
        </span>

        <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-wider text-brand-white">
          <TextType
            texts={["NIGERIA"]}
            typingSpeed={50}
            pauseDuration={60000}
            showCursor={false}
          />
        </h2>
      </div>

      {/* Expanding panels — every frame stays on screen, the open one grows.
          Hover or focus on desktop, tap on touch; nothing is hidden behind
          navigation, so there is no state to hunt for. */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 delay-100 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div
          className="flex flex-col md:flex-row gap-2 sm:gap-3 h-[70vh] md:h-[clamp(420px,58vh,620px)]"
          onMouseLeave={() => setActive(0)}
        >
          {PANELS.map((panel, i) => {
            const isOpen = active === i;
            return (
              <button
                key={panel.src}
                type="button"
                aria-label={panel.alt}
                aria-expanded={isOpen}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flexGrow: isOpen ? 3.4 : 1 }}
                className="group relative flex-1 min-h-0 min-w-0 basis-0 overflow-hidden outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <Image
                  src={panel.src}
                  alt=""
                  fill
                  placeholder="blur"
                  blurDataURL={panel.blurDataURL}
                  sizes="(max-width: 768px) 100vw, 55vw"
                  quality={80}
                  className={`object-cover object-[center_28%] transition-all duration-700 ${
                    isOpen ? "scale-100 grayscale-0" : "scale-105 grayscale-[0.55]"
                  }`}
                />

                {/* Dim the closed panels so the open one carries */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isOpen
                      ? "opacity-100 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent"
                      : "opacity-100 bg-brand-black/55"
                  }`}
                />
                <div
                  className={`absolute inset-0 border transition-colors duration-500 ${
                    isOpen ? "border-brand-gold/40" : "border-white/[0.06]"
                  }`}
                />

                {/* Plate number, always readable */}
                <span
                  className={`absolute top-4 left-4 font-heading text-[0.6rem] uppercase tracking-[0.3em] transition-colors duration-500 ${
                    isOpen ? "text-brand-gold" : "text-brand-white/50"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Gold rule sweeps in along the bottom of the open panel */}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-brand-gold transition-all duration-700 ${
                    isOpen ? "w-full" : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Affordance + position readout */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="font-heading text-[0.6rem] uppercase tracking-[0.3em] text-brand-muted/40">
            <span className="hidden md:inline">Hover to open</span>
            <span className="md:hidden">Tap to open</span>
          </span>
          <span className="font-heading text-[0.6rem] uppercase tracking-[0.3em] text-brand-gold-muted tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(PANELS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
