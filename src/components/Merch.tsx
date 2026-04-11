"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SHOP_URL } from "@/lib/constants";
import TextType from "@/components/ui/TextType";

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* CTA-first layout: message + button left, single hero image right */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: copy + CTA */}
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.4em] text-brand-pink mb-4">
                The Cloth
              </p>
              <h2
                className="font-display tracking-wider text-brand-white mb-6"
                style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
              >
                <TextType
                  texts={["WORN ON PURPOSE"]}
                  typingSpeed={50}
                  pauseDuration={60000}
                  showCursor={false}
                />
              </h2>
              <p className="text-guide-shine leading-relaxed mb-10 max-w-md text-sm sm:text-base">
                I make the clothes I actually want to wear. Same hands
                that write the songs. Put it on, carry the message.
                That&rsquo;s it.
              </p>
              <a
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-4 bg-brand-pink text-brand-white hover:bg-brand-pink-soft font-heading text-base tracking-[0.15em] transition-all duration-300"
              >
                SHOP NOW
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Right: hero image */}
            <div className="relative aspect-[3/4] overflow-hidden group">
              <Image
                src="/redsofastrange.JPEG"
                alt="Strange Loots streetwear — red collection lookbook"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent" />
              <div className="absolute inset-0 border border-white/[0.04]" />
            </div>
          </div>

          {/* Secondary images strip */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4">
            <div className="relative aspect-[16/9] overflow-hidden group">
              <Image
                src="/blacksofastrange.JPEG"
                alt="Strange Loots streetwear — black collection lookbook"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="50vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute inset-0 border border-white/[0.04]" />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden group">
              <Image
                src="/aptstrange.JPEG"
                alt="Strange Loots streetwear — Atlanta apartment lifestyle shot"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="50vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute inset-0 border border-white/[0.04]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
