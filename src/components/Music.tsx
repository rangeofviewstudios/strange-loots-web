"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { STREAMING_LINKS } from "@/lib/constants";
import TextType from "@/components/ui/TextType";

export default function Music() {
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
      id="music"
      ref={ref}
      className="relative py-20 sm:py-32 overflow-hidden"
    >
      {/* Background image - cinematic full-bleed */}
      <div className="absolute inset-0">
        <Image
          src="/tool2strange.JPEG"
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
          quality={60}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/92 via-brand-black/85 to-brand-black/95" />
      </div>

      {/* Top accent - gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section header */}
          <div className="mb-12 text-center">
            <p className="font-heading text-xs uppercase tracking-[0.4em] text-brand-red mb-3">
              Press Play
            </p>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-wider text-brand-white">
              <TextType
                texts={["THE SOUND"]}
                typingSpeed={50}
                pauseDuration={60000}
                showCursor={false}
              />
            </h2>
            <div className="w-16 h-px bg-brand-red mx-auto mt-4" />
          </div>

          {/* Streaming links */}
          <div className="max-w-lg mx-auto">
            <p className="font-heading text-[0.65rem] uppercase tracking-[0.4em] text-brand-gold-muted mb-5 text-center">
              Find It Here
            </p>
            <div className="flex flex-col gap-2">
              {STREAMING_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-5 py-3.5 bg-white/[0.02] border border-white/[0.05] hover:border-brand-red/40 hover:bg-brand-red/[0.04] transition-all duration-300"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0 transition-transform group-hover:scale-150"
                    style={{ backgroundColor: link.color }}
                  />
                  <span className="font-heading text-sm tracking-wider text-brand-white/85 flex-1">
                    {link.name}
                  </span>
                  <svg
                    className="w-3.5 h-3.5 text-brand-muted/40 group-hover:text-brand-red group-hover:translate-x-1 transition-all"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/20 to-transparent" />
    </section>
  );
}
