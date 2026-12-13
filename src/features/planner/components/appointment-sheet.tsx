import { useEffect, useState } from 'react';

import { confirmDelete } from '@/lib/confirm';

import { usePlannerStore } from '../store/planner-store';
import type { Appointment, AppointmentKind } from '../types';
import { addDays, dayNumber, todayKey, weekdayShort } from '../utils/dates';
import { ChipRow } from './chip-row';
import { Field } from './field';
import { PrimaryButton } from './primary-button';
import { Sheet } from './sheet';

type AppointmentSheetProps = {
  editing: Appointment | null;
  open: boolean;
  onClose: () => void;
};

const DAYS = [0, 1, 2, 3, 4, 5, 6];

const TIMES = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

/** Add or edit an appointment: what, when, where, and whether it takes the whole day. */
export function AppointmentSheet({ editing, open, onClose }: AppointmentSheetProps) {
  const addAppointment = usePlannerStore((s) => s.addAppointment);
  const updateAppointment = usePlannerStore((s) => s.updateAppointment);
  const removeAppointment = usePlannerStore((s) => s.removeAppointment);

  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [day, setDay] = useState(todayKey());
  const [time, setTime] = useState<string | null>('10:00');
  const [kind, setKind] = useState<AppointmentKind>('meeting');

  useEffect(() => {
    if (!open) return;
    setTitle(editing?.title ?? '');
    setPlace(editing?.place ?? '');
    setDay(editing?.day ?? todayKey());
    setTime(editing?.time ?? '10:00');
    setKind(editing?.kind ?? 'meeting');
  }, [open, editing]);

  const dayOptions = DAYS.map((offset) => {
    const key = addDays(todayKey(), offset);
    return { value: key, label: offset === 0 ? 'Heute' : weekdayShort(key), hint: `${dayNumber(key)}.` };
  });

  const timeOptions = [
    { value: 'all', label: 'Ganztägig' },
    ...TIMES.map((t) => ({ value: t, label: t })),
  ];

  const trimmed = title.trim();
  const save = () => {
    if (!trimmed) return;
    const start = time === 'all' ? null : time;
    const end = start ? TIMES[TIMES.indexOf(start) + 1] ?? null : null;
    if (editing) {
      updateAppointment(editing.id, { title: trimmed, place, day, time: start, endTime: end });
    } else {
      addAppointment({ title: trimmed, place, day, time: start, endTime: end, kind });
    }
    onClose();
  };

  const remove = () => {
    if (!editing) return;
    confirmDelete({
      title: 'Termin löschen?',
      message: `„${editing.title}“ wird entfernt.`,
      confirmLabel: 'Löschen',
      onConfirm: () => {
        removeAppointment(editing.id);
        onClose();
      },
    });
  };

  return (
    <Sheet
      visible={open}
      title={editing ? 'Termin bearbeiten' : 'Neuer Termin'}
      onClose={onClose}
      footer={<PrimaryButton label={editing ? 'Speichern' : 'Termin hinzufügen'} onPress={save} disabled={!trimmed} />}>
      <Field
        label="Termin"
        value={title}
        onChangeText={setTitle}
        placeholder="Was steht an?"
        autoFocus={!editing}
      />
      <Field label="Ort" value={place} onChangeText={setPlace} placeholder="Konferenzraum, Online …" />
      <ChipRow options={dayOptions} value={day} onChange={setDay} />
      <ChipRow
        options={timeOptions}
        value={time ?? 'all'}
        onChange={(value) => setTime(value === 'all' ? null : value)}
        scroll
      />
      {editing ? <PrimaryButton label="Termin löschen" tone="danger" onPress={remove} /> : null}
    </Sheet>
  );
}
