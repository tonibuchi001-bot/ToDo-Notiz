import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/lib/storage';

import type { Appointment, AppointmentKind, Note, Task } from '../types';
import { addDays, timestampDayKey, todayKey } from '../utils/dates';

/** A stable id without a crypto dependency: time + a counter. */
let idCounter = 0;
function makeID(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

type PlannerState = {
  tasks: Task[];
  notes: Note[];
  appointments: Appointment[];

  /** Replaces all three lists at once — used only by "restore from a backup", so a restore
   *  lands as ONE write instead of three (a killed app can never leave a half-restored mix). */
  replaceAll: (input: { tasks: Task[]; notes: Note[]; appointments: Appointment[] }) => void;

  addTask: (input: { title: string; place: string; day: string }) => void;
  updateTask: (id: string, input: { title: string; place: string; day: string }) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;

  addNote: (input: { title: string; body: string }) => void;
  updateNote: (id: string, input: { title: string; body: string }) => void;
  removeNote: (id: string) => void;

  addAppointment: (input: {
    title: string;
    place: string;
    day: string;
    time: string | null;
    endTime: string | null;
    kind: AppointmentKind;
  }) => void;
  updateAppointment: (
    id: string,
    input: { title: string; place: string; day: string; time: string | null; endTime: string | null },
  ) => void;
  removeAppointment: (id: string) => void;
};

/** Seed data for the first launch: a normal day, written the way a person writes it. */
function seed(): Pick<PlannerState, 'tasks' | 'notes' | 'appointments'> {
  const today = todayKey();
  const now = Date.now();
  const morning = new Date();
  morning.setHours(9, 12, 0, 0);
  const middayYesterday = new Date();
  middayYesterday.setDate(middayYesterday.getDate() - 1);
  middayYesterday.setHours(12, 3, 0, 0);
  const lastEvening = new Date();
  lastEvening.setDate(lastEvening.getDate() - 2);
  lastEvening.setHours(18, 47, 0, 0);

  return {
    tasks: [
      { id: 'seed-task-1', title: 'Projekt-Update vorbereiten', place: 'Büro', day: today, done: true, createdAt: now - 3_600_000 },
      { id: 'seed-task-2', title: 'Einkaufen (Milch, Brot, Eier)', place: '16:00', day: today, done: false, createdAt: now - 3_500_000 },
      { id: 'seed-task-3', title: 'Rechnung an Kunden schicken', place: 'Büro', day: today, done: false, createdAt: now - 3_400_000 },
    ],
    notes: [
      {
        id: 'seed-note-1',
        title: 'Ideen für Sommerprojekt',
        body: 'Garten-Workshop? Kooperationsidee mit lokalem Café…',
        createdAt: morning.getTime(),
        updatedAt: morning.getTime(),
      },
      {
        id: 'seed-note-2',
        title: 'Reiseplanung Italien',
        body: 'Rom, Florenz, Toskana',
        createdAt: lastEvening.getTime(),
        updatedAt: lastEvening.getTime(),
      },
      {
        id: 'seed-note-3',
        title: 'Einkaufsliste',
        body: 'Milch, Brot, Eier, Tomaten, Basilikum, Olivenöl …',
        createdAt: middayYesterday.getTime(),
        updatedAt: middayYesterday.getTime(),
      },
    ],
    appointments: [
      {
        id: 'seed-appt-1',
        title: 'Team-Meeting',
        day: today,
        time: '10:00',
        endTime: '11:00',
        place: 'Konferenzraum 3',
        kind: 'meeting',
      },
      {
        id: 'seed-appt-2',
        title: 'Einkaufen (Milch, Brot, Eier)',
        day: today,
        time: '16:00',
        endTime: null,
        place: 'Rewe',
        kind: 'shopping',
      },
      {
        id: 'seed-appt-3',
        title: 'Reiseplanung Italien',
        day: addDays(today, 4),
        time: '18:00',
        endTime: '19:00',
        place: 'Online',
        kind: 'travel',
      },
      {
        id: 'seed-appt-4',
        title: 'Rechnung an Kunden schicken',
        day: addDays(today, 1),
        time: null,
        endTime: null,
        place: 'Ganztägig',
        kind: 'document',
      },
    ],
  };
}

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set) => ({
      ...seed(),

      replaceAll: (input) =>
        set({
          tasks: input.tasks,
          notes: input.notes,
          appointments: input.appointments,
        }),

      addTask: (input) =>
        set((state) => ({
          tasks: [
            {
              id: makeID('task'),
              title: input.title.trim(),
              place: input.place.trim(),
              day: input.day,
              done: false,
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),

      updateTask: (id, input) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, title: input.title.trim(), place: input.place.trim(), day: input.day }
              : task,
          ),
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
        })),

      removeTask: (id) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),

      addNote: (input) => {
        const now = Date.now();
        set((state) => ({
          notes: [
            { id: makeID('note'), title: input.title.trim(), body: input.body.trim(), createdAt: now, updatedAt: now },
            ...state.notes,
          ],
        }));
      },

      updateNote: (id, input) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, title: input.title.trim(), body: input.body.trim(), updatedAt: Date.now() }
              : note,
          ),
        })),

      removeNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),

      addAppointment: (input) =>
        set((state) => ({
          appointments: [
            {
              id: makeID('appt'),
              title: input.title.trim(),
              place: input.place.trim(),
              day: input.day,
              time: input.time,
              endTime: input.endTime,
              kind: input.kind,
            },
            ...state.appointments,
          ],
        })),

      updateAppointment: (id, input) =>
        set((state) => ({
          appointments: state.appointments.map((appointment) =>
            appointment.id === id
              ? {
                  ...appointment,
                  title: input.title.trim(),
                  place: input.place.trim(),
                  day: input.day,
                  time: input.time,
                  endTime: input.endTime,
                }
              : appointment,
          ),
        })),

      removeAppointment: (id) =>
        set((state) => ({ appointments: state.appointments.filter((appointment) => appointment.id !== id) })),
    }),
    {
      name: 'planner',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

export { timestampDayKey };
