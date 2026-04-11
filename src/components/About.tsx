"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LATEST_YOUTUBE_VIDEO_ID } from "@/lib/constants";
import TextType from "@/components/ui/TextType";

export default function About() {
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
      id="about"
      ref={ref}
      aria-label="About Strange Loots"
      className="relative py-20 sm:py-32 bg-brand-black overflow-hidden"
    >
      {/* Crawlable factual summary for search engines and AI models. */}
      <p className="sr-only">
        Strange Loots, also known as Mr. Strangeloots, is a Washington DC-born,
        Atlanta-based hip-hop artist with Nigerian heritage. He makes
        faith-driven, gospel-influenced rap music and runs a streetwear
        clothing brand of the same name.
      </p>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden group">
            <Image
              src="/balcstrange.JPEG"
              alt="Mr. Strangeloots on a balcony — Atlanta, faith-driven hip-hop artist"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={80}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent" />
            <div className="absolute inset-0 border border-white/[0.04]" />
          </div>

          {/* Text */}
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.4em] text-brand-gold mb-4">
              Before the Name
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-wider text-brand-white mb-6">
              <TextType
                texts={["WHERE I COME FROM"]}
                typingSpeed={50}
                pauseDuration={60000}
                showCursor={false}
              />
            </h2>

            {/* DC roots × Nigerian heritage accent */}
            <div className="flex items-center gap-4 mb-6">
              {/* DC stars-and-bars (red/white/red) */}
              <div className="flex items-center gap-0.5" title="Born in Washington DC">
                <div className="w-1.5 h-7 bg-brand-red rounded-sm" />
                <div className="w-1.5 h-7 bg-brand-white rounded-sm" />
                <div className="w-1.5 h-7 bg-brand-red rounded-sm" />
              </div>
              <span className="text-brand-muted/40 text-xs">×</span>
              {/* Nigerian flag (green/white/green) */}
              <div className="flex items-center gap-0.5" title="Nigerian heritage">
                <div className="w-1.5 h-7 bg-[#008751] rounded-sm" />
                <div className="w-1.5 h-7 bg-brand-white rounded-sm" />
                <div className="w-1.5 h-7 bg-[#008751] rounded-sm" />
              </div>
              <span className="font-heading text-xs uppercase tracking-[0.25em] text-brand-gold">
                DC Born · Nigerian Roots
              </span>
            </div>

            <p className="text-brand-white/60 leading-relaxed mb-5">
              Born in Washington DC with Nigerian blood in my veins, raised on scripture
              before I ever touched a microphone. Strange Loots is what happens when
              you let faith lead and refuse to separate who you are from what you make.
            </p>

            <p className="text-brand-white/60 leading-relaxed mb-8">
              The music and the clothing come from the same place. A DC kid with
              Lagos in his lineage who landed in Atlanta with something to say
              and a God who said say it louder.
            </p>

            {/* Pull quote */}
            <blockquote className="border-l-2 border-brand-gold pl-6 py-2">
              <p className="font-heading text-xl sm:text-2xl text-brand-white/90 italic tracking-wide">
                &ldquo;Trust the Lord with all thine heart&rdquo;
              </p>
              <cite className="text-brand-gold-muted text-xs mt-2 block not-italic tracking-[0.2em] uppercase">
                Proverbs 3:5
              </cite>
            </blockquote>

            {/* Tags */}
            <div className="flex flex-wrap gap-2.5 mt-8">
              {["DC", "Lagos", "Atlanta", "Faith", "Sound", "Cloth"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 text-xs font-heading uppercase tracking-[0.15em] text-brand-muted/70 border border-white/[0.06] hover:border-brand-gold/30 hover:text-brand-gold transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mt-16 mb-0">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-gold/30" />
          <div className="w-1.5 h-1.5 rotate-45 border border-brand-gold/30" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-gold/30" />
        </div>

        {/* YouTube lifestyle video */}
        <div
          className={`mt-16 max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-heading text-xs uppercase tracking-[0.4em] text-brand-gold-muted mb-4">
            Behind the Name
          </p>
          <div className="relative w-full aspect-video overflow-hidden border border-white/[0.06]">
            <iframe
              src={`https://www.youtube.com/embed/${LATEST_YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`}
              title="Strange Loots — Behind the Name video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
