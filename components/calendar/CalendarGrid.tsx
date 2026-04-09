"use client";

import { isSameDay } from "date-fns";
import DateCell from "./DateCell";
import { buildCalendarGrid, isInRange, isRangeStart, isRangeEnd, WEEKDAY_LABELS } from "@/lib/calendarUtils";
import type { DateRange } from "@/hooks/useDateRange";

interface CalendarGridProps {
  year: number;
  month: number;
  range: DateRange;
  effectiveEnd: Date | null;
  notes: Record<string, unknown[]>;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date) => void;
  onDateLeave: () => void;
}

export default function CalendarGrid({
  year,
  month,
  range,
  effectiveEnd,
  notes,
  onDateClick,
  onDateHover,
  onDateLeave,
}: CalendarGridProps) {
  const cells = buildCalendarGrid(year, month);

  return (
    <div className="px-3 sm:px-5 pb-4 pt-3">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="flex items-center justify-center py-1.5"
          >
            <span className="text-[11px] font-body font-medium tracking-widest uppercase text-[var(--text-muted)]">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7 gap-y-1 sm:gap-y-2">
        {cells.map((cell) => {
          const dateKey = `${cell.date.getFullYear()}-${String(cell.date.getMonth() + 1).padStart(2, "0")}-${String(cell.date.getDate()).padStart(2, "0")}`;
          const cellNotes = (notes[dateKey] as unknown[]) ?? [];

          const rangeStart = range.start;
          const rangeEnd = effectiveEnd;

          // For in-range check, use effectiveEnd (includes hover)
          const cellIsInRange = isInRange(cell.date, rangeStart, rangeEnd);
          const cellIsStart = isRangeStart(cell.date, rangeStart);
          const cellIsEnd = isRangeEnd(cell.date, rangeEnd);

          // "selected" = start (when no end yet) or start/end endpoints
          const isSelected =
            (rangeStart && isSameDay(cell.date, rangeStart)) ||
            (range.end && isSameDay(cell.date, range.end))
              ? true
              : false;

          return (
            <DateCell
              key={cell.date.toISOString()}
              cell={cell}
              isRangeStart={cellIsStart}
              isRangeEnd={cellIsEnd}
              isInRange={cellIsInRange}
              isSelected={isSelected}
              hasNotes={cellNotes.length > 0}
              onClick={onDateClick}
              onMouseEnter={onDateHover}
              onMouseLeave={onDateLeave}
            />
          );
        })}
      </div>
    </div>
  );
}
