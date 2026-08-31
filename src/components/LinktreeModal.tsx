"use client";

import { useEffect, useState, useCallback } from "react";
import { STREAMING_LINKS, YOUTUBE_URL } from "@/lib/constants";

function SpotifyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function SoundCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c0-.057-.045-.1-.09-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.165 1.308c0 .055.045.094.099.094.051 0 .09-.038.09-.094l.2-1.308-.2-1.332c0-.057-.04-.094-.09-.094m1.83-1.229c-.063 0-.12.045-.12.104l-.21 2.563.225 2.458c0 .06.045.12.12.12.06 0 .105-.061.12-.12l.24-2.458-.24-2.563c-.009-.06-.054-.104-.12-.104m.945-.089c-.075 0-.135.06-.15.135l-.193 2.64.21 2.544c.016.077.075.135.149.135.075 0 .135-.06.15-.135l.225-2.544-.225-2.64c-.015-.075-.075-.135-.15-.135m1.065.327c-.09 0-.149.075-.164.164l-.18 2.313.18 2.55c.015.09.075.164.164.164.09 0 .164-.074.164-.164l.209-2.55-.209-2.313c0-.089-.074-.164-.164-.164m1.05-.46c-.09 0-.18.075-.18.179l-.165 2.458.165 2.505c0 .104.09.179.18.179s.165-.075.18-.179l.195-2.505-.195-2.458c-.015-.104-.09-.179-.18-.179m1.095-.19c-.105 0-.195.09-.195.194l-.15 2.459.15 2.474c0 .12.09.21.195.21.104 0 .194-.09.194-.21l.176-2.474-.176-2.459c0-.105-.09-.194-.194-.194m1.11-.58c-.12 0-.209.09-.224.209l-.13 2.85.13 2.42c.015.119.105.209.224.209.12 0 .209-.09.225-.209l.15-2.42-.15-2.85c-.016-.12-.105-.21-.225-.21m1.094-.163c-.135 0-.239.105-.239.24l-.12 2.805.12 2.39c0 .135.104.24.239.24.12 0 .24-.105.24-.24l.135-2.39-.135-2.805c0-.135-.12-.24-.24-.24m1.095.072c-.135 0-.255.12-.255.255l-.09 2.52.09 2.37c0 .15.12.27.255.27.135 0 .255-.12.255-.27l.105-2.37-.105-2.52c0-.135-.12-.255-.255-.255m3.21-.065c-.045-.015-.105-.015-.15-.015-.195 0-.375.06-.525.165-.12-1.425-1.305-2.535-2.76-2.535-.375 0-.72.075-1.035.21-.12.06-.165.12-.165.24v5.085c0 .12.09.225.21.24h4.425c.87 0 1.575-.705 1.575-1.575 0-.87-.705-1.575-1.575-1.575" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

const ICON_MAP: Record<string, () => React.ReactElement> = {
  spotify: SpotifyIcon,
  apple: AppleIcon,
  soundcloud: SoundCloudIcon,
};

export default function LinktreeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("sl-modal-dismissed");
    if (!dismissed) {
      setIsOpen(true);
      requestAnimationFrame(() => setIsVisible(true));
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      sessionStorage.removeItem("sl-modal-dismissed");
      setIsOpen(true);
      requestAnimationFrame(() => setIsVisible(true));
    };
    window.addEventListener("sl:open-modal", handleOpen);
    return () => window.removeEventListener("sl:open-modal", handleOpen);
  }, []);

  const close = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsOpen(false);
      sessionStorage.setItem("sl-modal-dismissed", "true");
      document.body.classList.remove("modal-open");
    }, 400);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      window.addEventListener("keydown", handleEscape);
      return () => {
        window.removeEventListener("keydown", handleEscape);
        document.body.classList.remove("modal-open");
      };
    }
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Stream Strange Loots music"
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-400 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-black/95 backdrop-blur-xl"
        onClick={close}
      />

      {/* Content */}
      <div
        className={`relative z-10 w-full max-w-md mx-4 flex flex-col items-center transition-all duration-400 ${
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        {/* Close button */}
        <button
          onClick={close}
          className="absolute -top-12 right-0 text-brand-muted hover:text-brand-gold transition-colors p-2"
          aria-label="Close modal"
        >
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Gold line accent */}
        <div className="w-12 h-px bg-brand-gold mb-6" />

        {/* Artist Name */}
        <h2 className="font-display text-7xl sm:text-8xl tracking-wider text-brand-white mb-2 text-center">
          STRANGE LOOTS
        </h2>

        {/* Subtitle */}
        <p className="text-brand-gold text-xs uppercase tracking-[0.4em] mb-10 font-heading">
          Tap to Stream · Watch
        </p>

        {/* Streaming Links */}
        <div className="w-full space-y-2.5">
          {STREAMING_LINKS.map((link) => {
            const IconComponent = ICON_MAP[link.icon];
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 w-full px-6 py-4 bg-white/[0.03] border border-white/[0.06] rounded-lg transition-all duration-300 hover:bg-white/[0.06] hover:border-brand-gold/30"
              >
                <span className="text-brand-muted group-hover:text-brand-white transition-colors">
                  {IconComponent && <IconComponent />}
                </span>
                <span className="font-heading text-lg tracking-wide text-brand-white/90">
                  {link.name}
                </span>
                <svg
                  className="w-4 h-4 ml-auto text-brand-muted/50 group-hover:text-brand-gold group-hover:translate-x-1 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            );
          })}
        </div>

        {/* Watch — YouTube */}
        <div className="w-full mt-2.5">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 w-full px-6 py-4 bg-white/[0.03] border border-white/[0.06] rounded-lg transition-all duration-300 hover:bg-white/[0.06] hover:border-brand-red/40"
          >
            <span className="text-brand-muted group-hover:text-brand-white transition-colors">
              <YouTubeIcon />
            </span>
            <span className="font-heading text-lg tracking-wide text-brand-white/90">
              YouTube
            </span>
            <span className="font-heading text-[0.6rem] uppercase tracking-[0.25em] text-brand-muted/50">
              Watch
            </span>
            <svg
              className="w-4 h-4 ml-auto text-brand-muted/50 group-hover:text-brand-red group-hover:translate-x-1 transition-all"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Enter Site */}
        <button
          onClick={close}
          className="mt-10 px-10 py-3 border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10 hover:border-brand-gold font-heading text-sm tracking-[0.2em] transition-all duration-300"
        >
          ENTER SITE
        </button>
      </div>
    </div>
  );
}

export function ReopenModalButton() {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("sl:open-modal"));
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-brand-white font-heading text-lg tracking-wider transition-all duration-300 hover:scale-[1.03] animate-pulse-glow"
    >
      HEAR IT
    </button>
  );
}
