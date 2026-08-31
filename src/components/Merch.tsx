"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SHOP_URL } from "@/lib/constants";
import { MERCH_IMAGES } from "@/lib/merch-images";
import TextType from "@/components/ui/TextType";

const LOOKS = [
  MERCH_IMAGES["merch-red-sofa"],
  MERCH_IMAGES["merch-black-sofa"],
  MERCH_IMAGES["merch-apartment"],
];

/** Ticker text. Rendered twice so the -50% loop is seamless. */
const TICKER = ["WEAR IT", "STRANGE LOOTS", "WORN ON PURPOSE", "STRANGE LOOTS"];

export default function Merch() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
      id="merch"
      ref={ref}
      className="relative py-20 sm:py-32 bg-brand-black overflow-hidden"
    >
      {/* Masthead: type left, CTA right, sharing a baseline */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="font-heading text-xs uppercase tracking-[0.4em] text-brand-pink mb-4">
          The Cloth
        </p>
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end">
          <h2
            className="md:col-span-7 font-display tracking-wider text-brand-white leading-[0.85]"
            style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}
          >
            <TextType
              texts={["WORN ON PURPOSE"]}
              typingSpeed={50}
              pauseDuration={60000}
              showCursor={false}
            />
          </h2>

          <div className="md:col-span-5 md:pb-3">
            <p className="text-guide-shine leading-relaxed mb-8 max-w-sm text-sm sm:text-base">
              I make the clothes I actually want to wear. Same hands
              that write the songs. Put it on. That&rsquo;s it.
            </p>
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-brand-pink text-brand-white hover:bg-brand-pink-soft font-heading text-base tracking-[0.15em] transition-all duration-300"
            >
              SHOP NOW
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Ticker band */}
      <div
        aria-hidden
        className="relative my-14 sm:my-20 py-4 border-y border-white/[0.06] overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((run) => (
            <div key={run} className="flex shrink-0 items-center">
              {TICKER.map((word, i) => (
                <span key={`${run}-${i}`} className="flex items-center">
                  <span className="font-display text-2xl sm:text-4xl tracking-[0.2em] text-brand-white/[0.14] px-6 sm:px-10">
                    {word}
                  </span>
                  <span className="w-1.5 h-1.5 rotate-45 border border-brand-pink/40 shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lookbook — offset spread, all frames 3:4 to match the source crops */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-4 sm:gap-6">
          {LOOKS.map((look, i) => (
            <a
              key={look.src}
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative block aspect-[3/4] overflow-hidden transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${
                // Staggered columns: tall lead, offset middle, wide-set third.
                i === 0
                  ? "md:col-span-5"
                  : i === 1
                    ? "md:col-span-4 md:mt-16"
                    : "md:col-span-3 md:mt-32"
              }`}
              style={{ transitionDelay: `${100 + i * 120}ms` }}
            >
              <Image
                src={look.src}
                alt={look.alt}
                fill
                placeholder="blur"
                blurDataURL={look.blurDataURL}
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={80}
              />

              {/* Legibility floor for the caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-brand-black/10 to-transparent" />
              <div className="absolute inset-0 border border-white/[0.06] group-hover:border-brand-pink/40 transition-colors duration-500" />

              {/* Caption - just a plate number; these looks have no names yet */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <span className="font-heading text-[0.65rem] uppercase tracking-[0.35em] text-brand-white/70 group-hover:text-brand-pink transition-colors duration-300">
                  {String(i + 1).padStart(2, "0")} / {String(LOOKS.length).padStart(2, "0")}
                </span>
                <span className="shrink-0 text-brand-white/50 group-hover:text-brand-pink group-hover:translate-x-1 transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
