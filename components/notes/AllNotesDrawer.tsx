"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { X, BookOpen, Trash2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Note, NoteColor } from "@/hooks/useNotes";

const NOTE_COLORS: Record<NoteColor, { bg: string; border: string; text: string }> = {
  indigo:  { bg: "bg-indigo-50",  border: "border-indigo-100",  text: "text-indigo-800"  },
  rose:    { bg: "bg-rose-50",    border: "border-rose-100",    text: "text-rose-800"    },
  amber:   { bg: "bg-amber-50",   border: "border-amber-100",   text: "text-amber-800"   },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-800" },
  sky:     { bg: "bg-sky-50",     border: "border-sky-100",     text: "text-sky-800"     },
};

interface AllNotesDrawerProps {
  allNotes: Note[];
  onDelete: (dateKey: string, noteId: string) => void;
  onClose: () => void;
}

export default function AllNotesDrawer({ allNotes, onDelete, onClose }: AllNotesDrawerProps) {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? allNotes.filter((n) => n.text.toLowerCase().includes(query.toLowerCase()))
    : allNotes;

  // Group by dateKey
  const grouped = filtered.reduce<Record<string, Note[]>>((acc, note) => {
    acc[note.dateKey] = acc[note.dateKey] ?? [];
    acc[note.dateKey].push(note);
    return acc;
  }, {});

  const sortedKeys = Object.keys(grouped).sort((a, b) => (a > b ? -1 : 1));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

      {/* Drawer */}
      <div
        className="relative w-full max-w-sm h-full bg-white shadow-2xl flex flex-col animate-slide-up sm:animate-none"
        style={{ animationDuration: "0.3s" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <BookOpen size={16} className="text-indigo-500" />
            <h2 className="font-body font-semibold text-[var(--text-primary)]">All Notes</h2>
            <span className="text-xs bg-indigo-100 text-indigo-600 rounded-full px-2 py-0.5 font-medium">
              {allNotes.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 py-3 border-b border-gray-50">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
            <Search size={13} className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes…"
              className="flex-1 bg-transparent text-sm font-body text-[var(--text-primary)] placeholder:text-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Notes list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {sortedKeys.length === 0 ? (
            <div className="text-center py-12 text-sm font-body text-[var(--text-muted)]">
              {query ? "No notes match your search." : "No notes yet. Add one from the calendar!"}
            </div>
          ) : (
            sortedKeys.map((dateKey) => (
              <div key={dateKey}>
                <p className="text-xs font-mono text-[var(--text-muted)] mb-2 uppercase tracking-widest">
                  {format(parseISO(dateKey), "MMMM d, yyyy")}
                </p>
                <div className="flex flex-col gap-2">
                  {grouped[dateKey].map((note) => {
                    const colors = NOTE_COLORS[note.color];
                    return (
                      <div
                        key={note.id}
                        className={cn(
                          "group flex items-start gap-2 px-3.5 py-3 rounded-xl border",
                          colors.bg,
                          colors.border
                        )}
                      >
                        <p className={cn("flex-1 text-sm font-body leading-relaxed", colors.text)}>
                          {note.text}
                        </p>
                        <button
                          onClick={() => onDelete(note.dateKey, note.id)}
                          className="shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-rose-400 hover:bg-white/60 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
