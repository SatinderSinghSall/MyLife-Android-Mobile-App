"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`
        group fixed bottom-6 right-5 z-50
        sm:bottom-8 sm:right-8

        inline-flex h-14 items-center justify-center gap-3
        rounded-2xl px-5 sm:px-6

        border border-white/25
        bg-gradient-to-br from-[#8765F2] via-[#7654E8] to-[#6240D2]
        text-white

        shadow-[0_8px_25px_rgba(118,84,232,0.32),inset_0_1px_0_rgba(255,255,255,0.25)]

        transition-all duration-300 ease-out
        hover:-translate-y-1.5
        hover:scale-[1.04]
        hover:shadow-[0_14px_35px_rgba(118,84,232,0.42),inset_0_1px_0_rgba(255,255,255,0.3)]
        active:translate-y-0
        active:scale-95

        focus-visible:outline-none
        focus-visible:ring-4
        focus-visible:ring-brand/30
        focus-visible:ring-offset-4

        ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-6 scale-90 opacity-0"
        }
      `}
    >
      <span
        className="
        flex size-8 items-center justify-center
        rounded-xl bg-white/15
        ring-1 ring-white/15
        transition-colors duration-300
        group-hover:bg-white/25
      "
      >
        <ArrowUp
          size={21}
          strokeWidth={2.7}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
      </span>

      <span className="hidden text-sm font-bold tracking-wide sm:inline">
        Back to top
      </span>
    </button>
  );
}
