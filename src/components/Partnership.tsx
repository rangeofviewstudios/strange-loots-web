"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Partnership() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 sm:py-28 bg-brand-black overflow-hidden"
    >
      {/* Top hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col items-center text-center transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* ROV Logo */}
          <a
            href="https://www.rovstudios.com/sound"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-40 h-32 sm:w-56 sm:h-44 mb-8 block hover:opacity-80 transition-opacity duration-300 logo-shine"
          >
            <Image
              src="/rovbrownlogo.png"
              alt="R.O.V Studios"
              fill
              className="object-contain"
              sizes="224px"
            />
          </a>

          {/* Label */}
          <p className="font-heading text-[0.65rem] uppercase tracking-[0.4em] text-brand-gold-muted mb-5">
            Creative Partnership
          </p>

          {/* Copy */}
          <p className="text-brand-muted leading-relaxed max-w-xl text-sm sm:text-base">
            Built in creative partnership with <span className="text-brand-white">R.O.V Studios</span>.
            We linked up to cut through the noise. No cookie-cutter templates, no soulless builds.
            Every artist deserves a stage that hits as hard as the music.
          </p>
        </div>
      </div>
    </section>
  );
}
