import { useState } from 'react';

import { usePlannerStore } from '../store/planner-store';
import type { Appointment, Note, Task, TaskOrder } from '../types';
import { todayKey } from '../utils/dates';

type SheetState<T> = { open: boolean; editing: T | null };

const CLOSED = { open: false, editing: null };

function sortTasks(tasks: Task[], order: TaskOrder): Task[] {
  if (order === 'done') return [...tasks].sort((a, b) => Number(b.done) - Number(a.done));
  if (order === 'open') return [...tasks].sort((a, b) => Number(a.done) - Number(b.done));
  return [...tasks].sort((a, b) => a.createdAt - b.createdAt);
}

/** Everything the Heute screen needs: today's tasks in the chosen order, the next
 *  appointments and the latest notes, plus which sheet is open. */
export function useTodayScreen() {
  const tasks = usePlannerStore((s) => s.tasks);
  const notes = usePlannerStore((s) => s.notes);
  const appointments = usePlannerStore((s) => s.appointments);
  const toggleTask = usePlannerStore((s) => s.toggleTask);

  const [order, setOrder] = useState<TaskOrder>('open');
  const [taskSheet, setTaskSheet] = useState<SheetState<Task>>(CLOSED);
  const [apptSheet, setApptSheet] = useState<SheetState<Appointment>>(CLOSED);
  const [noteSheet, setNoteSheet] = useState<SheetState<Note>>(CLOSED);

  const today = todayKey();
  const todaysTasks = sortTasks(
    tasks.filter((task) => task.day === today || (!task.done && task.day < today)),
    order,
  );
  const openCount = todaysTasks.filter((task) => !task.done).length;
  const todayAppointments = appointments.filter((appointment) => appointment.day === today);
  const nextAppointments = [...appointments]
    .filter((appointment) => appointment.day >= today)
    .sort((a, b) => (a.day + (a.time ?? '00:00')).localeCompare(b.day + (b.time ?? '00:00')))
    .slice(0, 1);
  const recentNotes = [...notes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 2);

  const allDone = todaysTasks.length > 0 && openCount === 0;

  return {
    today,
    tasks: todaysTasks,
    openCount,
    allDone,
    totalCount: todaysTasks.length,
    order,
    setOrder,
    todayAppointments,
    nextAppointments,
    recentNotes,
    noteCount: notes.length,
    appointmentCount: appointments.filter((appointment) => appointment.day >= today).length,
    toggleTask,
    taskSheet,
    openTaskSheet: (task: Task | null) => setTaskSheet({ open: true, editing: task }),
    closeTaskSheet: () => setTaskSheet(CLOSED),
    apptSheet,
    openApptSheet: (appointment: Appointment | null) => setApptSheet({ open: true, editing: appointment }),
    closeApptSheet: () => setApptSheet(CLOSED),
    noteSheet,
    openNoteSheet: (note: Note | null) => setNoteSheet({ open: true, editing: note }),
    closeNoteSheet: () => setNoteSheet(CLOSED),
  };
}
