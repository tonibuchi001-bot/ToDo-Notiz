import { Directory, File, Paths } from 'expo-file-system';

import type { Appointment, AppointmentKind, BackupFile, Note, ParsedBackup, Task } from '../types';

/** The folder the app owns for its own safety copies, inside its documents directory. */
const SAFETY_DIR = 'Sicherungen';

/** "TaskNote-Sicherung-2026-12-13" — sortable, and readable if a person opens the file. */
export function backupFileName(date: Date): string {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `TaskNote-Sicherung-${y}-${m}-${d}.json`;
}

/** "13. Dezember 2026, 14:32" — the label the person reads in the backup sheet. */
export function friendlyStamp(date: Date): string {
  const months = [
    'Januar',
    'Februar',
    'März',
    'April',
    'Mai',
    'Juni',
    'Juli',
    'August',
    'September',
    'Oktober',
    'November',
    'Dezember',
  ];
  const hh = `${date.getHours()}`.padStart(2, '0');
  const mm = `${date.getMinutes()}`.padStart(2, '0');
  return `${date.getDate()}. ${months[date.getMonth()]} ${date.getFullYear()}, ${hh}:${mm}`;
}

/** The backup object for the current store contents. */
export function buildBackup(input: {
  tasks: Task[];
  notes: Note[];
  appointments: Appointment[];
}): BackupFile {
  return {
    app: 'TaskNote',
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    tasks: input.tasks,
    notes: input.notes,
    appointments: input.appointments,
  };
}

/**
 * Writes the backup to a file in the app's cache directory and returns it, ready to hand to
 * the share sheet. The cache is the right place: the share sheet copies the file wherever the
 * person sends it, and the system may clean the cache afterwards without touching the data.
 */
export function writeBackupFile(backup: BackupFile): File {
  const file = new File(Paths.cache, backupFileName(new Date()));
  if (file.exists) file.delete();
  file.create();
  file.write(JSON.stringify(backup, null, 2));
  return file;
}

/** "Sicherheitskopie-2026-12-13_14-32-05.json" — local time, and sortable as text so the
 *  newest copy is simply the last name. */
function safetyCopyName(date: Date): string {
  const pad = (value: number) => `${value}`.padStart(2, '0');
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const clock = `${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  return `Sicherheitskopie-${day}_${clock}.json`;
}

/** Reads the date back out of a safety-copy file name, or null if it is not one of ours. */
export function safetyCopyDate(name: string): Date | null {
  const match = /^Sicherheitskopie-(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})-(\d{2})\.json$/.exec(name);
  if (!match) return null;
  const [, y, m, d, hh, mm, ss] = match.map(Number);
  const date = new Date(y, m - 1, d, hh, mm, ss);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Writes a safety copy of what is about to be replaced. Never overwrites an older one:
 *  the file name carries the exact second. */
export function writeSafetyCopy(backup: BackupFile): File {
  const dir = new Directory(Paths.document, SAFETY_DIR);
  if (!dir.exists) dir.create({ intermediates: true });
  const file = new File(dir, safetyCopyName(new Date()));
  if (file.exists) file.delete();
  file.create();
  file.write(JSON.stringify(backup, null, 2));
  return file;
}

/** The safety copies on disk, newest first. Read-only: an odd entry is skipped, never
 *  thrown — a stray file must not break the backup sheet. */
export function listSafetyCopies(): File[] {
  const dir = new Directory(Paths.document, SAFETY_DIR);
  if (!dir.exists) return [];
  return dir
    .list()
    .map((entry) => entry.name)
    .filter((name) => safetyCopyDate(name) !== null)
    .sort((a, b) => b.localeCompare(a))
    .map((name) => new File(dir, name));
}

/* ------------------------------------------------------------------ validation */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

const KINDS: AppointmentKind[] = ['meeting', 'document', 'shopping', 'travel'];

/** A day the app can always compare and format: "YYYY-MM-DD" with a real calendar date. */
function isDayKey(value: unknown): value is string {
  if (!isString(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

function isClockTime(value: unknown): value is string {
  return isString(value) && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function toTask(value: unknown): Task | null {
  if (!isRecord(value)) return null;
  const { id, title, place, day, done, createdAt } = value;
  if (!isString(id) || !id || !isString(title) || !title.trim()) return null;
  if (!isString(place) || !isDayKey(day) || typeof done !== 'boolean' || !isNumber(createdAt)) return null;
  return { id, title, place, day, done, createdAt };
}

function toNote(value: unknown): Note | null {
  if (!isRecord(value)) return null;
  const { id, title, body, createdAt, updatedAt } = value;
  if (!isString(id) || !id || !isString(title) || !isString(body)) return null;
  if (!isNumber(createdAt) || !isNumber(updatedAt)) return null;
  return { id, title, body, createdAt, updatedAt };
}

function toAppointment(value: unknown): Appointment | null {
  if (!isRecord(value)) return null;
  const { id, title, day, time, endTime, place, kind } = value;
  if (!isString(id) || !id || !isString(title) || !isDayKey(day) || !isString(place)) return null;
  if (!isString(kind) || !KINDS.includes(kind as AppointmentKind)) return null;
  if (time !== null && !isClockTime(time)) return null;
  if (endTime !== null && !isClockTime(endTime)) return null;
  return { id, title, day, time, endTime, place, kind: kind as AppointmentKind };
}

/** Maps a list, and gives up on the whole file if ONE entry is wrong — a restore is all or
 *  nothing, never a silently shortened list. */
function toList<T>(value: unknown, convert: (entry: unknown) => T | null): T[] | null {
  if (!Array.isArray(value)) return null;
  const out: T[] = [];
  for (const entry of value) {
    const item = convert(entry);
    if (!item) return null;
    out.push(item);
  }
  return out;
}

export type BackupParseResult = { ok: true; parsed: ParsedBackup } | { ok: false; reason: string };

/**
 * Turns the text of a picked file into a restore-ready backup, or explains in plain German why
 * it will not be used. Everything is checked BEFORE the store is touched.
 */
export function parseBackup(text: string): BackupParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'Die Datei ist keine gültige JSON-Datei.' };
  }
  if (!isRecord(raw)) return { ok: false, reason: 'Die Datei enthält keine Sicherung.' };
  if (raw.app !== 'TaskNote') return { ok: false, reason: 'Das ist keine TaskNote-Sicherung.' };
  if (raw.formatVersion !== 1) {
    return { ok: false, reason: 'Diese Sicherung stammt aus einer neueren Version von TaskNote.' };
  }

  const tasks = toList(raw.tasks, toTask);
  const notes = toList(raw.notes, toNote);
  const appointments = toList(raw.appointments, toAppointment);
  if (!tasks || !notes || !appointments) {
    return { ok: false, reason: 'Die Sicherung ist unvollständig oder beschädigt.' };
  }

  const exportedAt = isString(raw.exportedAt) ? new Date(raw.exportedAt) : new Date();
  const valid = !Number.isNaN(exportedAt.getTime());

  return {
    ok: true,
    parsed: {
      backup: {
        app: 'TaskNote',
        formatVersion: 1,
        exportedAt: valid ? exportedAt.toISOString() : new Date().toISOString(),
        tasks,
        notes,
        appointments,
      },
      taskCount: tasks.length,
      noteCount: notes.length,
      appointmentCount: appointments.length,
      exportedLabel: friendlyStamp(valid ? exportedAt : new Date()),
    },
  };
}
