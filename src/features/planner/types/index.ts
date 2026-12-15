/** The three things TaskNote holds. Everything the app shows is one of these. */

export type Task = {
  id: string;
  title: string;
  /** Free-form trailing line: "Heute · Büro", "Heute · 16:00". */
  place: string;
  /** dayKey("…") of the day the task belongs to. */
  day: string;
  done: boolean;
  createdAt: number;
};

export type Note = {
  id: string;
  title: string;
  body: string;
  createdAt: number;
  updatedAt: number;
};

export type AppointmentKind = 'meeting' | 'document' | 'shopping' | 'travel';

export type Appointment = {
  id: string;
  title: string;
  /** Day the appointment falls on, "YYYY-MM-DD". */
  day: string;
  /** "HH:MM", or null for an all-day appointment. */
  time: string | null;
  endTime: string | null;
  place: string;
  kind: AppointmentKind;
};

/** The three ways a task row can be sorted on the Heute screen. */
export type TaskOrder = 'open' | 'all' | 'done';
