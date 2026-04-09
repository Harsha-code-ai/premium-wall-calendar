"use client";

import { format } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_IMAGES } from "@/lib/calendarUtils";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export default function HeroSection({
  currentDate,
  onPrevMonth,
  onNextMonth,
  onToday,
}: HeroSectionProps) {
  const month = currentDate.getMonth();
  const hero = HERO_IMAGES[month];

  return (
    <div className="relative w-full overflow-hidden rounded-t-2xl" style={{ aspectRatio: "16/7" }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out hero-shimmer"
        style={{ backgroundImage: `url(${hero.url})` }}
      />

      {/* Gradient overlays — bottom for text, edges for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />

      {/* Top bar: nav arrows */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-4">
        <button
          onClick={onPrevMonth}
          className={cn(
            "group flex items-center justify-center w-8 h-8 rounded-full",
            "bg-white/10 backdrop-blur-sm border border-white/20",
            "text-white hover:bg-white/25 transition-all duration-200",
            "active:scale-90"
          )}
          aria-label="Previous month"
        >
          <ChevronLeft size={16} strokeWidth={2.5} />
        </button>

        <button
          onClick={onToday}
          className={cn(
            "px-3 py-1 rounded-full text-xs font-body font-medium tracking-wide",
            "bg-white/10 backdrop-blur-sm border border-white/20",
            "text-white/90 hover:bg-white/25 hover:text-white transition-all duration-200",
            "active:scale-95"
          )}
        >
          Today
        </button>

        <button
          onClick={onNextMonth}
          className={cn(
            "group flex items-center justify-center w-8 h-8 rounded-full",
            "bg-white/10 backdrop-blur-sm border border-white/20",
            "text-white hover:bg-white/25 transition-all duration-200",
            "active:scale-90"
          )}
          aria-label="Next month"
        >
          <ChevronRight size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* Bottom content: month + year + credit */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-5">
        <div className="flex items-end justify-between">
          <div>
            <p
              className="font-display text-white/60 text-sm tracking-[0.2em] uppercase mb-0.5"
              style={{ fontWeight: 300 }}
            >
              {format(currentDate, "yyyy")}
            </p>
            <h2
              className="font-display text-white leading-none tracking-tight"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 400 }}
            >
              {format(currentDate, "MMMM")}
            </h2>
          </div>

          <span className="text-white/35 font-body text-xs tracking-wider">
            {hero.credit}
          </span>
        </div>
      </div>

      {/* Decorative hole punch (wall calendar aesthetic) */}
      <div className="absolute top-[-1px] left-1/2 -translate-x-1/2 flex gap-16">
        <div className="w-5 h-5 rounded-full bg-[var(--bg-base)] shadow-inner border border-black/10" />
        <div className="w-5 h-5 rounded-full bg-[var(--bg-base)] shadow-inner border border-black/10" />
      </div>
    </div>
  );
}
