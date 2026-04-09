"use client";

import { useState, useEffect, useCallback } from "react";
import { formatDateKey } from "@/lib/calendarUtils";

export interface Note {
  id: string;
  dateKey: string;        // "yyyy-MM-dd"
  text: string;
  createdAt: number;
  color: NoteColor;
}

export type NoteColor = "indigo" | "rose" | "amber" | "emerald" | "sky";

const STORAGE_KEY = "wall-calendar-notes";

function loadFromStorage(): Record<string, Note[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveToStorage(data: Record<string, Note[]>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Record<string, Note[]>>({});
  const [hydrated, setHydrated] = useState(false);

  // Load once on mount
  useEffect(() => {
    setNotes(loadFromStorage());
    setHydrated(true);
  }, []);

  const getNotesForDate = useCallback(
    (date: Date): Note[] => {
      const key = formatDateKey(date);
      return notes[key] ?? [];
    },
    [notes]
  );

  const addNote = useCallback(
    (date: Date, text: string, color: NoteColor = "indigo") => {
      if (!text.trim()) return;
      const key = formatDateKey(date);
      const newNote: Note = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        dateKey: key,
        text: text.trim(),
        createdAt: Date.now(),
        color,
      };
      setNotes((prev) => {
        const updated = {
          ...prev,
          [key]: [...(prev[key] ?? []), newNote],
        };
        saveToStorage(updated);
        return updated;
      });
    },
    []
  );

  const deleteNote = useCallback((dateKey: string, noteId: string) => {
    setNotes((prev) => {
      const updated = {
        ...prev,
        [dateKey]: (prev[dateKey] ?? []).filter((n) => n.id !== noteId),
      };
      if (updated[dateKey].length === 0) delete updated[dateKey];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const updateNote = useCallback(
    (dateKey: string, noteId: string, text: string) => {
      if (!text.trim()) return;
      setNotes((prev) => {
        const updated = {
          ...prev,
          [dateKey]: (prev[dateKey] ?? []).map((n) =>
            n.id === noteId ? { ...n, text: text.trim() } : n
          ),
        };
        saveToStorage(updated);
        return updated;
      });
    },
    []
  );

  /** All notes sorted by date descending */
  const allNotes = Object.values(notes)
    .flat()
    .sort((a, b) => b.createdAt - a.createdAt);

  return {
    notes,
    hydrated,
    getNotesForDate,
    addNote,
    deleteNote,
    updateNote,
    allNotes,
  };
}
