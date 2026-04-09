"use client";

import { useState, useCallback } from "react";
import { addMonths, subMonths } from "date-fns";
import { BookOpen } from "lucide-react";

import HeroSection from "./HeroSection";
import CalendarGrid from "./CalendarGrid";
import RangeInfo from "./RangeInfo";
import NotesPanel from "@/components/notes/NotesPanel";
import AllNotesDrawer from "@/components/notes/AllNotesDrawer";
import { useDateRange } from "@/hooks/useDateRange";
import { useNotes } from "@/hooks/useNotes";
import { cn } from "@/lib/utils";

export default function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAllNotes, setShowAllNotes] = useState(false);

  const {
    range,
    selectionState,
    effectiveEnd,
    setHoverDate,
    handleDateClick,
    clearRange,
  } = useDateRange();

  const {
    notes,
    hydrated,
    getNotesForDate,
    addNote,
    deleteNote,
    updateNote,
    allNotes,
  } = useNotes();

  // The selected date for notes = start of range (or single selected)
  const activeNoteDate = range.start ?? null;
  const activeNotes = activeNoteDate ? getNotesForDate(activeNoteDate) : [];

  const handlePrevMonth = useCallback(() => {
    setCurrentDate((d) => subMonths(d, 1));
  }, []);

  const handleNextMonth = useCallback(() => {
    setCurrentDate((d) => addMonths(d, 1));
  }, []);

  const handleToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const handleDateHover = useCallback(
    (date: Date) => {
      if (selectionState === "selecting") {
        setHoverDate(date);
      }
    },
    [selectionState, setHoverDate]
  );

  const handleDateLeave = useCallback(() => {
    setHoverDate(null);
  }, [setHoverDate]);

  return (
    <>
      {/* ── OUTER WRAPPER ── */}
      <div className="max-w-5xl mx-auto">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8 px-1">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight"
              style={{ fontWeight: 400 }}>
              My Planner
            </h1>
            <p className="text-sm font-body text-[var(--text-muted)] mt-0.5">
              Select dates · Add notes · Stay organised
            </p>
          </div>

          {allNotes.length > 0 && (
            <button
              onClick={() => setShowAllNotes(true)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body font-medium",
                "bg-white border border-[var(--border-subtle)] shadow-card",
                "text-[var(--text-secondary)] hover:text-indigo-600 hover:border-indigo-200",
                "transition-all duration-200 active:scale-95"
              )}
            >
              <BookOpen size={14} />
              <span className="hidden sm:inline">All Notes</span>
              <span className="bg-indigo-100 text-indigo-600 text-xs rounded-full px-2 py-0.5 font-semibold">
                {allNotes.length}
              </span>
            </button>
          )}
        </div>

        {/* ── MAIN LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 lg:gap-6 items-start">

          {/* ── CALENDAR CARD ── */}
          <div
            className={cn(
              "bg-white rounded-2xl overflow-hidden",
              "shadow-calendar",
              "border border-[var(--border-subtle)]",
              "animate-scale-in"
            )}
          >
            {/* Nail/punch holes decoration at top */}
            <div className="flex justify-center gap-24 pt-3 pb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
            </div>

            {/* Hero */}
            <HeroSection
              currentDate={currentDate}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onToday={handleToday}
            />

            {/* Calendar grid */}
            <div className="mt-1">
              <CalendarGrid
                year={currentDate.getFullYear()}
                month={currentDate.getMonth()}
                range={range}
                effectiveEnd={effectiveEnd}
                notes={notes as Record<string, unknown[]>}
                onDateClick={handleDateClick}
                onDateHover={handleDateHover}
                onDateLeave={handleDateLeave}
              />
            </div>

            {/* Range info bar */}
            <RangeInfo
              range={range}
              selectionState={selectionState}
              onClear={clearRange}
            />

            {/* Instruction hint */}
            <p className="text-center text-[11px] font-body text-[var(--text-muted)] pb-4 opacity-60">
              Click once to start, click again to end selection
            </p>
          </div>

          {/* ── NOTES SIDEBAR ── */}
          <div
            className={cn(
              "bg-white rounded-2xl p-5",
              "shadow-calendar border border-[var(--border-subtle)]",
              "animate-scale-in",
              "lg:sticky lg:top-6"
            )}
            style={{ animationDelay: "60ms" }}
          >
            {!hydrated ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-5 h-5 rounded-full border-2 border-indigo-300 border-t-indigo-600 animate-spin" />
              </div>
            ) : (
              <NotesPanel
                selectedDate={activeNoteDate}
                notes={activeNotes}
                onAddNote={addNote}
                onDeleteNote={deleteNote}
                onUpdateNote={updateNote}
              />
            )}

            {/* Notes for the full range */}
            {range.start && range.end && (
              <div className="mt-5 pt-4 border-t border-gray-50">
                <p className="text-xs font-body text-[var(--text-muted)] mb-2">
                  <span className="font-medium text-indigo-600">Range notes</span> — click any date in the range to add notes for that specific day.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ── MOBILE NOTES BELOW ── (already part of sidebar on mobile via stacked grid) */}

        {/* Footer */}
        <p className="text-center text-xs font-body text-[var(--text-muted)] mt-8 opacity-50 pb-4">
          Premium Wall Calendar · Notes saved locally · {new Date().getFullYear()}
        </p>
      </div>

      {/* All Notes Drawer */}
      {showAllNotes && (
        <AllNotesDrawer
          allNotes={allNotes}
          onDelete={deleteNote}
          onClose={() => setShowAllNotes(false)}
        />
      )}
    </>
  );
}
