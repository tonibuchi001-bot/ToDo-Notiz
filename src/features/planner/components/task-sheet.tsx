import { useEffect, useState } from 'react';

import { confirmDelete } from '@/lib/confirm';

import { usePlannerStore } from '../store/planner-store';
import type { Task } from '../types';
import { addDays, dayNumber, relativeDay, todayKey, weekdayShort } from '../utils/dates';
import { ChipRow } from './chip-row';
import { Field } from './field';
import { PrimaryButton } from './primary-button';
import { Sheet } from './sheet';

type TaskSheetProps = {
  /** null = the sheet is closed; { task: null } = creating; { task } = editing. */
  editing: Task | null;
  open: boolean;
  onClose: () => void;
};

const DAY_CHOICES = [
  { offset: 0, label: 'Heute' },
  { offset: 1, label: 'Morgen' },
  { offset: 2, label: 'Übermorgen' },
  { offset: 7, label: 'Nächste Woche' },
];

/** Add or edit one task: what it is, where, and which day it belongs to. */
export function TaskSheet({ editing, open, onClose }: TaskSheetProps) {
  const addTask = usePlannerStore((s) => s.addTask);
  const updateTask = usePlannerStore((s) => s.updateTask);
  const removeTask = usePlannerStore((s) => s.removeTask);

  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [day, setDay] = useState(todayKey());

  useEffect(() => {
    if (!open) return;
    setTitle(editing?.title ?? '');
    setPlace(editing?.place ?? '');
    setDay(editing?.day ?? todayKey());
  }, [open, editing]);

  const dayOptions = DAY_CHOICES.map((choice) => {
    const key = addDays(todayKey(), choice.offset);
    return { value: key, label: choice.label, hint: `${weekdayShort(key)} ${dayNumber(key)}.` };
  });

  const trimmed = title.trim();
  const save = () => {
    if (!trimmed) return;
    if (editing) updateTask(editing.id, { title: trimmed, place, day });
    else addTask({ title: trimmed, place, day });
    onClose();
  };

  const remove = () => {
    if (!editing) return;
    confirmDelete({
      title: 'Aufgabe löschen?',
      message: `„${editing.title}“ wird entfernt.`,
      confirmLabel: 'Löschen',
      onConfirm: () => {
        removeTask(editing.id);
        onClose();
      },
    });
  };

  return (
    <Sheet
      visible={open}
      title={editing ? 'Aufgabe bearbeiten' : 'Neue Aufgabe'}
      onClose={onClose}
      footer={
        <PrimaryButton label={editing ? 'Speichern' : 'Aufgabe hinzufügen'} onPress={save} disabled={!trimmed} />
      }>
      <Field
        label="Aufgabe"
        value={title}
        onChangeText={setTitle}
        placeholder="Was ist zu tun?"
        autoFocus={!editing}
        returnKeyType="done"
      />
      <Field label="Ort oder Zeit" value={place} onChangeText={setPlace} placeholder="Büro, Zuhause, 16:00 …" />
      <ChipRow options={dayOptions} value={day} onChange={setDay} />
      {editing ? <PrimaryButton label="Aufgabe löschen" tone="danger" onPress={remove} /> : null}
    </Sheet>
  );
}
