"use client";

import { format, differenceInDays } from "date-fns";
import { X, CalendarRange } from "lucide-react";
import type { DateRange } from "@/hooks/useDateRange";
import { cn } from "@/lib/utils";

interface RangeInfoProps {
  range: DateRange;
  selectionState: string;
  onClear: () => void;
}

export default function RangeInfo({ range, selectionState, onClear }: RangeInfoProps) {
  const isSelecting = selectionState === "selecting";

  if (!range.start && !isSelecting) return null;

  const dayCount =
    range.start && range.end
      ? differenceInDays(range.end, range.start) + 1
      : null;

  return (
    <div
      className={cn(
        "mx-3 sm:mx-5 mb-3 px-4 py-2.5 rounded-xl",
        "bg-indigo-50 border border-indigo-100",
        "flex items-center justify-between gap-3",
        "animate-fade-in",
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <CalendarRange size={14} className="text-indigo-500 shrink-0" />
        <div className="flex items-center gap-1.5 text-sm font-body text-indigo-800 flex-wrap">
          {range.start && (
            <span className="font-medium">{format(range.start, "MMM d")}</span>
          )}
          {isSelecting && !range.end && (
            <span className="text-indigo-400">→ select end date…</span>
          )}
          {range.end && (
            <>
              <span className="text-indigo-400">→</span>
              <span className="font-medium">{format(range.end, "MMM d, yyyy")}</span>
              {dayCount !== null && dayCount > 1 && (
                <span className="text-indigo-500 text-xs">
                  ({dayCount} days)
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <button
        onClick={onClear}
        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-indigo-400 hover:bg-indigo-200 hover:text-indigo-600 transition-colors"
        aria-label="Clear selection"
      >
        <X size={12} strokeWidth={2.5} />
      </button>
    </div>
  );
}
