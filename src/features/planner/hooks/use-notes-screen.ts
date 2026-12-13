import { useState } from 'react';

import { usePlannerStore } from '../store/planner-store';
import type { Note } from '../types';

type SheetState = { open: boolean; editing: Note | null };

const CLOSED: SheetState = { open: false, editing: null };

/** Everything the Notizen screen needs: the notes filtered by the search field, a quick
 *  note that saves itself, and which note the editor is showing. */
export function useNotesScreen() {
  const notes = usePlannerStore((s) => s.notes);
  const addNote = usePlannerStore((s) => s.addNote);

  const [query, setQuery] = useState('');
  const [quick, setQuick] = useState('');
  const [sheet, setSheet] = useState<SheetState>(CLOSED);

  const needle = query.trim().toLowerCase();
  const sorted = [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
  const visible = needle
    ? sorted.filter((note) => `${note.title} ${note.body}`.toLowerCase().includes(needle))
    : sorted;

  const trimmedQuick = quick.trim();
  const submitQuick = () => {
    if (!trimmedQuick) return;
    addNote({ title: trimmedQuick, body: '' });
    setQuick('');
  };

  return {
    notes: visible,
    noteCount: notes.length,
    query,
    setQuery,
    quick,
    setQuick,
    submitQuick,
    canSaveQuick: trimmedQuick.length > 0,
    sheet,
    openSheet: (note: Note | null) => setSheet({ open: true, editing: note }),
    closeSheet: () => setSheet(CLOSED),
  };
}
