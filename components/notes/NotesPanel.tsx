"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Plus, Trash2, StickyNote, ChevronDown, ChevronUp, Pencil, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Note, NoteColor } from "@/hooks/useNotes";

const COLOR_OPTIONS: { value: NoteColor; bg: string; border: string; dot: string; label: string }[] = [
  { value: "indigo", bg: "bg-indigo-50", border: "border-indigo-200", dot: "bg-indigo-400", label: "Indigo" },
  { value: "rose",   bg: "bg-rose-50",   border: "border-rose-200",   dot: "bg-rose-400",   label: "Rose"   },
  { value: "amber",  bg: "bg-amber-50",  border: "border-amber-200",  dot: "bg-amber-400",  label: "Amber"  },
  { value: "emerald",bg: "bg-emerald-50",border: "border-emerald-200",dot: "bg-emerald-400",label: "Green"  },
  { value: "sky",    bg: "bg-sky-50",    border: "border-sky-200",    dot: "bg-sky-400",    label: "Sky"    },
];

const NOTE_COLORS: Record<NoteColor, { bg: string; border: string; text: string; badge: string }> = {
  indigo:  { bg: "bg-indigo-50",  border: "border-indigo-100",  text: "text-indigo-800",  badge: "bg-indigo-100 text-indigo-600"  },
  rose:    { bg: "bg-rose-50",    border: "border-rose-100",    text: "text-rose-800",    badge: "bg-rose-100 text-rose-600"      },
  amber:   { bg: "bg-amber-50",   border: "border-amber-100",   text: "text-amber-800",   badge: "bg-amber-100 text-amber-600"    },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-800", badge: "bg-emerald-100 text-emerald-600" },
  sky:     { bg: "bg-sky-50",     border: "border-sky-100",     text: "text-sky-800",     badge: "bg-sky-100 text-sky-600"        },
};

interface NotesPanelProps {
  selectedDate: Date | null;
  notes: Note[];
  onAddNote: (date: Date, text: string, color: NoteColor) => void;
  onDeleteNote: (dateKey: string, noteId: string) => void;
  onUpdateNote: (dateKey: string, noteId: string, text: string) => void;
}

export default function NotesPanel({
  selectedDate,
  notes,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
}: NotesPanelProps) {
  const [inputText, setInputText] = useState("");
  const [selectedColor, setSelectedColor] = useState<NoteColor>("indigo");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAdd = () => {
    if (!selectedDate || !inputText.trim()) return;
    onAddNote(selectedDate, inputText, selectedColor);
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleAdd();
    }
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  const confirmEdit = (note: Note) => {
    onUpdateNote(note.dateKey, note.id, editText);
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <StickyNote size={15} className="text-[var(--text-muted)]" />
          <h3 className="font-body font-medium text-sm text-[var(--text-secondary)] tracking-wide uppercase">
            Notes
          </h3>
          {notes.length > 0 && (
            <span className="text-xs bg-indigo-100 text-indigo-600 rounded-full px-2 py-0.5 font-medium">
              {notes.length}
            </span>
          )}
        </div>
        <button
          onClick={() => setIsExpanded((v) => !v)}
          className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors p-1"
        >
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {isExpanded && (
        <div className="flex flex-col gap-3 animate-fade-in">
          {/* Active date label */}
          {selectedDate ? (
            <p className="text-xs font-body text-[var(--text-muted)] px-1">
              Adding note for{" "}
              <span className="font-medium text-indigo-600">
                {format(selectedDate, "MMMM d, yyyy")}
              </span>
            </p>
          ) : (
            <p className="text-xs font-body text-[var(--text-muted)] px-1">
              Select a date on the calendar to add a note
            </p>
          )}

          {/* Input area */}
          <div
            className={cn(
              "rounded-xl border bg-white transition-all duration-200",
              selectedDate
                ? "border-[var(--border-subtle)] shadow-note"
                : "border-dashed border-gray-200 opacity-60 pointer-events-none"
            )}
          >
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Write a note… (⌘↵ to save)"
              rows={3}
              disabled={!selectedDate}
              className={cn(
                "w-full px-4 pt-3 pb-2 text-sm font-body resize-none",
                "text-[var(--text-primary)] placeholder:text-[var(--text-muted)]",
                "bg-transparent rounded-t-xl",
                "focus:ring-0 focus:outline-none",
              )}
            />

            {/* Toolbar: color picker + add button */}
            <div className="flex items-center justify-between px-3 pb-3 pt-1 border-t border-gray-50">
              {/* Color swatches */}
              <div className="flex items-center gap-1.5">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setSelectedColor(c.value)}
                    title={c.label}
                    className={cn(
                      "w-5 h-5 rounded-full transition-all duration-150",
                      c.dot,
                      selectedColor === c.value
                        ? "scale-125 ring-2 ring-offset-1 ring-current opacity-100"
                        : "opacity-50 hover:opacity-80 hover:scale-110"
                    )}
                  />
                ))}
              </div>

              <button
                onClick={handleAdd}
                disabled={!inputText.trim()}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium font-body",
                  "transition-all duration-150",
                  inputText.trim()
                    ? "bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                )}
              >
                <Plus size={12} strokeWidth={2.5} />
                Add Note
              </button>
            </div>
          </div>

          {/* Notes list */}
          {notes.length === 0 ? (
            <div className="text-center py-6 text-[var(--text-muted)] text-sm font-body">
              No notes yet for this date.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {notes.map((note) => {
                const colors = NOTE_COLORS[note.color];
                const isEditing = editingId === note.id;

                return (
                  <div
                    key={note.id}
                    className={cn(
                      "note-card group rounded-xl border px-4 py-3 transition-all duration-200",
                      colors.bg,
                      colors.border,
                      "shadow-note"
                    )}
                  >
                    {isEditing ? (
                      <div className="flex flex-col gap-2">
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          autoFocus
                          rows={3}
                          className={cn(
                            "w-full text-sm font-body resize-none bg-white/70 rounded-lg px-3 py-2",
                            "border border-white/80 focus:outline-none focus:ring-1 focus:ring-indigo-300",
                            colors.text
                          )}
                        />
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={cancelEdit}
                            className="p-1.5 rounded-lg text-gray-400 hover:bg-white/60 transition-colors"
                          >
                            <X size={13} />
                          </button>
                          <button
                            onClick={() => confirmEdit(note)}
                            className="p-1.5 rounded-lg text-indigo-500 hover:bg-white/60 transition-colors"
                          >
                            <Check size={13} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <p className={cn("flex-1 text-sm font-body leading-relaxed", colors.text)}>
                          {note.text}
                        </p>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <button
                            onClick={() => startEdit(note)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-500 hover:bg-white/60 transition-all"
                          >
                            <Pencil size={12} />
                          </button>
                          <button
                            onClick={() => onDeleteNote(note.dateKey, note.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-white/60 transition-all"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    )}

                    {!isEditing && (
                      <p className="text-[10px] font-body mt-1.5 opacity-50 text-current">
                        {format(new Date(note.createdAt), "h:mm a")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
