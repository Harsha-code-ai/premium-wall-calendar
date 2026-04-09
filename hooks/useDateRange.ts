"use client";

import { useState, useCallback } from "react";
import { isBefore, isSameDay } from "date-fns";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

type SelectionState = "idle" | "selecting";

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [selectionState, setSelectionState] = useState<SelectionState>("idle");
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const handleDateClick = useCallback(
    (date: Date) => {
      if (selectionState === "idle") {
        // First click — set start
        setRange({ start: date, end: null });
        setSelectionState("selecting");
      } else {
        // Second click — set end
        if (range.start && isSameDay(date, range.start)) {
          // Same day — clear selection
          setRange({ start: null, end: null });
          setSelectionState("idle");
        } else if (range.start && isBefore(date, range.start)) {
          // Clicked before start — swap
          setRange({ start: date, end: range.start });
          setSelectionState("idle");
        } else {
          setRange((prev) => ({ ...prev, end: date }));
          setSelectionState("idle");
        }
        setHoverDate(null);
      }
    },
    [selectionState, range.start]
  );

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setSelectionState("idle");
    setHoverDate(null);
  }, []);

  /** The effective end for visual highlighting during hover */
  const effectiveEnd =
    selectionState === "selecting" && hoverDate ? hoverDate : range.end;

  return {
    range,
    selectionState,
    hoverDate,
    effectiveEnd,
    setHoverDate,
    handleDateClick,
    clearRange,
  };
}
