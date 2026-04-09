import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay,
  isWithinInterval,
  format,
} from "date-fns";

export interface DayCell {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

/**
 * Returns a 6-week (42 cells) grid for the given month.
 */
export function buildCalendarGrid(year: number, month: number): DayCell[] {
  const firstDay = startOfMonth(new Date(year, month));
  const lastDay = endOfMonth(firstDay);

  const gridStart = startOfWeek(firstDay, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(lastDay, { weekStartsOn: 0 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd }).map((date) => ({
    date,
    isCurrentMonth: isSameMonth(date, firstDay),
    isToday: isToday(date),
  }));
}

/**
 * Checks if a date falls within the selected range (inclusive).
 */
export function isInRange(
  date: Date,
  startDate: Date | null,
  endDate: Date | null
): boolean {
  if (!startDate || !endDate) return false;
  const start = startDate <= endDate ? startDate : endDate;
  const end = startDate <= endDate ? endDate : startDate;
  return isWithinInterval(date, { start, end });
}

export function isRangeStart(date: Date, startDate: Date | null): boolean {
  return !!startDate && isSameDay(date, startDate);
}

export function isRangeEnd(date: Date, endDate: Date | null): boolean {
  return !!endDate && isSameDay(date, endDate);
}

export function formatDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Hero image pool — Unsplash curated landscape/nature shots.
 * Each entry is paired with the month index (0 = Jan, 11 = Dec).
 */
export const HERO_IMAGES: Record<number, { url: string; credit: string }> = {
  0: {
    url: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200&q=80",
    credit: "Winter Frost",
  },
  1: {
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
    credit: "February Light",
  },
  2: {
    url: "https://images.unsplash.com/photo-1490750967868-88df5691cc60?w=1200&q=80",
    credit: "Spring Bloom",
  },
  3: {
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80",
    credit: "April Forest",
  },
  4: {
    url: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&q=80",
    credit: "May Fields",
  },
  5: {
    url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
    credit: "Summer Solstice",
  },
  6: {
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    credit: "July Lake",
  },
  7: {
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=80",
    credit: "August Heat",
  },
  8: {
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
    credit: "September Leaves",
  },
  9: {
    url: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1200&q=80",
    credit: "Autumn Peak",
  },
  10: {
    url: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&q=80",
    credit: "November Fog",
  },
  11: {
    url: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=1200&q=80",
    credit: "Winter Wonderland",
  },
};

export const US_HOLIDAYS: Record<string, string> = {
  "01-01": "New Year's Day",
  "01-15": "MLK Day",
  "02-14": "Valentine's Day",
  "03-17": "St. Patrick's Day",
  "04-01": "April Fools'",
  "05-27": "Memorial Day",
  "06-19": "Juneteenth",
  "07-04": "Independence Day",
  "09-02": "Labor Day",
  "10-31": "Halloween",
  "11-28": "Thanksgiving",
  "12-25": "Christmas",
  "12-31": "New Year's Eve",
};

export function getHoliday(date: Date): string | null {
  const key = format(date, "MM-dd");
  return US_HOLIDAYS[key] ?? null;
}
