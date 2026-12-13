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

/** Everything a backup file carries. `app` + `formatVersion` let an import refuse a file
 *  that is not one of ours before it touches a single entry. */
export type BackupFile = {
  app: 'TaskNote';
  formatVersion: 1;
  exportedAt: string;
  tasks: Task[];
  notes: Note[];
  appointments: Appointment[];
};

/** A backup file that passed every check, plus what it will replace. */
export type ParsedBackup = {
  backup: BackupFile;
  taskCount: number;
  noteCount: number;
  appointmentCount: number;
  /** "13. Dezember 2026, 14:32" — for the preview line. */
  exportedLabel: string;
};

/** A safety copy the app wrote itself into its documents folder. */
export type SafetyCopy = {
  uri: string;
  name: string;
  /** "13. Dezember 2026, 14:32" */
  label: string;
};
