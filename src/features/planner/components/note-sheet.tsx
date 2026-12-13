import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';

import { confirmDelete } from '@/lib/confirm';

import { usePlannerStore } from '../store/planner-store';
import type { Note } from '../types';
import { Field } from './field';
import { PrimaryButton } from './primary-button';
import { Sheet } from './sheet';

type NoteSheetProps = {
  editing: Note | null;
  open: boolean;
  onClose: () => void;
};

/** Write or edit a note — a title and as much text as the thought needs. */
export function NoteSheet({ editing, open, onClose }: NoteSheetProps) {
  const addNote = usePlannerStore((s) => s.addNote);
  const updateNote = usePlannerStore((s) => s.updateNote);
  const removeNote = usePlannerStore((s) => s.removeNote);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (!open) return;
    setTitle(editing?.title ?? '');
    setBody(editing?.body ?? '');
  }, [open, editing]);

  const trimmed = title.trim();
  const save = () => {
    if (!trimmed) return;
    if (editing) updateNote(editing.id, { title: trimmed, body });
    else addNote({ title: trimmed, body });
    onClose();
  };

  const remove = () => {
    if (!editing) return;
    confirmDelete({
      title: 'Notiz löschen?',
      message: `„${editing.title}“ wird entfernt.`,
      confirmLabel: 'Löschen',
      onConfirm: () => {
        removeNote(editing.id);
        onClose();
      },
    });
  };

  return (
    <Sheet
      visible={open}
      title={editing ? 'Notiz bearbeiten' : 'Neue Notiz'}
      onClose={onClose}
      footer={<PrimaryButton label={editing ? 'Speichern' : 'Notiz speichern'} onPress={save} disabled={!trimmed} />}>
      <ScrollView className="max-h-96" contentContainerClassName="gap-4" keyboardShouldPersistTaps="handled">
        <Field
          label="Titel"
          value={title}
          onChangeText={setTitle}
          placeholder="Worum geht es?"
          autoFocus={!editing}
        />
        <Field
          label="Notiz"
          value={body}
          onChangeText={setBody}
          placeholder="Schreib es auf …"
          multiline
        />
        {editing ? <PrimaryButton label="Notiz löschen" tone="danger" onPress={remove} /> : null}
      </ScrollView>
    </Sheet>
  );
}
