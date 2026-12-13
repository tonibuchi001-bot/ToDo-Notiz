import { useState } from 'react';

import { usePlannerStore } from '../store/planner-store';
import type { Appointment } from '../types';
import { addDays, longDateWithWeekday, todayKey, weekdayIndex } from '../utils/dates';

type SheetState = { open: boolean; editing: Appointment | null };

const CLOSED: SheetState = { open: false, editing: null };

export type AppointmentGroup = {
  day: string;
  /** "Heute", "Diese Woche", "Nächste Woche". */
  dayLabel: string;
  /** "Di, 22. April" — the first day the bucket starts on. */
  dateLabel: string;
  appointments: Appointment[];
};

/** Today, the rest of this week, next week — the three buckets the design lists.
 *  Everything further out falls into "Später". */
function bucketOf(day: string, today: string): number {
  if (day === today) return 0;
  const daysAhead = weekdayIndex(day) - weekdayIndex(today);
  if (daysAhead > 0) return 1;
  if (daysAhead > -7) return 2;
  return 3;
}

const BUCKET_LABELS = ['Heute', 'Diese Woche', 'Nächste Woche', 'Später'];

/** Everything the Termine screen needs: the week strip, the day it has selected, the
 *  upcoming appointments grouped the way the design lists them, and the open editor. */
export function useAppointmentsScreen() {
  const appointments = usePlannerStore((s) => s.appointments);
  const today = todayKey();

  const [weekStart, setWeekStart] = useState(addDays(today, -weekdayIndex(today)));
  const [selected, setSelected] = useState(today);
  const [sheet, setSheet] = useState<SheetState>(CLOSED);

  const upcoming = [...appointments]
    .filter((appointment) => appointment.day >= today)
    .sort((a, b) => (a.day + (a.time ?? '00:00')).localeCompare(b.day + (b.time ?? '00:00')));

  const counts: Record<string, number> = {};
  for (const appointment of appointments) {
    counts[appointment.day] = (counts[appointment.day] ?? 0) + 1;
  }

  const groups: AppointmentGroup[] = [];
  for (const appointment of upcoming) {
    const bucket = bucketOf(appointment.day, today);
    const last = groups[groups.length - 1];
    if (last && last.dayLabel === BUCKET_LABELS[bucket]) {
      last.appointments.push(appointment);
      continue;
    }
    groups.push({
      day: appointment.day,
      dayLabel: BUCKET_LABELS[bucket],
      dateLabel: longDateWithWeekday(appointment.day),
      appointments: [appointment],
    });
  }

  const selectedDay = appointments.filter((appointment) => appointment.day === selected);

  return {
    weekStart,
    selected,
    setSelected,
    counts,
    shiftWeek: (weeks: number) => setWeekStart((start) => addDays(start, weeks * 7)),
    groups,
    selectedDay,
    selectedLabel: selected === today ? 'Heute' : longDateWithWeekday(selected),
    appointmentCount: upcoming.length,
    sheet,
    openSheet: (appointment: Appointment | null) => setSheet({ open: true, editing: appointment }),
    closeSheet: () => setSheet(CLOSED),
  };
}
