"use client";

import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { getHoliday } from "@/lib/calendarUtils";
import type { DayCell } from "@/lib/calendarUtils";

interface DateCellProps {
  cell: DayCell;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isSelected: boolean;
  hasNotes: boolean;
  onClick: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
}

export default function DateCell({
  cell,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isSelected,
  hasNotes,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: DateCellProps) {
  const { date, isCurrentMonth, isToday } = cell;
  const dayNum = format(date, "d");
  const dayOfWeek = date.getDay(); // 0 = Sun, 6 = Sat
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const holiday = getHoliday(date);

  const isSingleSelected = isSelected && !isInRange;
  const isEndpointSelected = isRangeStart || isRangeEnd;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center",
        // Range fill strip (horizontal)
        isInRange && !isEndpointSelected && "day-in-range",
        isRangeStart && isInRange && "day-range-start",
        isRangeEnd && isInRange && "day-range-end",
      )}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseLeave={onMouseLeave}
    >
      {/* Range background strip */}
      {isInRange && (
        <div
          className={cn(
            "absolute inset-y-1 w-full pointer-events-none",
            "bg-indigo-100",
            isRangeStart && "left-1/2 rounded-l-none",
            isRangeEnd && "right-1/2",
          )}
        />
      )}

      {/* The date circle button */}
      <button
        onClick={() => onClick(date)}
        aria-label={`Select ${format(date, "MMMM d, yyyy")}`}
        className={cn(
          "date-cell relative z-10",
          "w-9 h-9 sm:w-10 sm:h-10 rounded-full",
          "flex items-center justify-center",
          "text-sm font-body",

          // Default state
          !isCurrentMonth && "opacity-30",
          isCurrentMonth && !isEndpointSelected && !isSingleSelected
            ? isWeekend
              ? "text-indigo-600/70"
              : "text-[var(--text-primary)]"
            : "",

          // Today border
          isToday && !isEndpointSelected && [
            "ring-2 ring-indigo-400 ring-offset-1 ring-offset-white font-medium",
          ],

          // Selected endpoint
          isEndpointSelected && [
            "bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-200",
          ],

          // Single selected (no range)
          isSingleSelected && !isInRange && [
            "bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-200",
          ],

          // Hover state for non-selected cells
          !isEndpointSelected && isCurrentMonth && [
            "hover:bg-indigo-50 hover:text-indigo-700",
          ],
        )}
      >
        <span className="relative z-10 leading-none">{dayNum}</span>

        {/* Note dot */}
        {hasNotes && (
          <span
            className={cn(
              "absolute bottom-1 left-1/2 -translate-x-1/2",
              "w-1 h-1 rounded-full",
              isEndpointSelected ? "bg-white/80" : "bg-indigo-400",
            )}
          />
        )}
      </button>

      {/* Holiday label — only visible on larger screens */}
      {holiday && isCurrentMonth && (
        <span className="hidden lg:block absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-indigo-400/80 font-body pointer-events-none">
          {holiday}
        </span>
      )}
    </div>
  );
}
