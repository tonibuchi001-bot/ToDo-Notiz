/** Date helpers shared by the three screens. Days are stored as "YYYY-MM-DD" keys
 *  and compared as strings, so a stored day never drifts with the device's timezone. */

const MONTHS = [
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

const MONTHS_SHORT = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const WEEKDAYS_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const WEEKDAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

/** "2025-04-22" for a Date in local time. */
export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayKey(): string {
  return dayKey(new Date());
}

export function parseDay(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, days: number): string {
  const date = parseDay(key);
  date.setDate(date.getDate() + days);
  return dayKey(date);
}

/** Monday-first index (0 = Monday … 6 = Sunday). */
export function weekdayIndex(key: string): number {
  return (parseDay(key).getDay() + 6) % 7;
}

export function weekdayShort(key: string): string {
  return WEEKDAYS_SHORT[weekdayIndex(key)];
}

export function weekdayLong(key: string): string {
  return WEEKDAYS_LONG[weekdayIndex(key)];
}

export function dayNumber(key: string): number {
  return parseDay(key).getDate();
}

export function monthShort(key: string): string {
  return MONTHS_SHORT[parseDay(key).getMonth()];
}

export function monthName(month: number): string {
  return MONTHS[month];
}

/** "22. April" */
export function longDate(key: string): string {
  const date = parseDay(key);
  return `${date.getDate()}. ${MONTHS[date.getMonth()]}`;
}

/** "Di, 22. April" */
export function longDateWithWeekday(key: string): string {
  return `${weekdayShort(key)}, ${longDate(key)}`;
}

/** "Freitag, 12. Dezember" — the Heute screen's subtitle. */
export function fullDate(key: string): string {
  const date = parseDay(key);
  return `${weekdayLong(key)}, ${date.getDate()}. ${MONTHS[date.getMonth()]}`;
}

/** "Heute", "Gestern", "Morgen", or "22. April". */
export function relativeDay(key: string): string {
  const today = todayKey();
  if (key === today) return 'Heute';
  if (key === addDays(today, -1)) return 'Gestern';
  if (key === addDays(today, 1)) return 'Morgen';
  return longDate(key);
}

/** "Heute · 09:12", "Gestern · 18:47", "22. April". */
export function relativeDayTime(key: string, timestamp: number): string {
  const dayLabel = relativeDay(key);
  if (dayLabel !== longDate(key)) {
    const date = new Date(timestamp);
    return `${dayLabel} · ${`${date.getHours()}`.padStart(2, '0')}:${`${date.getMinutes()}`.padStart(2, '0')}`;
  }
  return dayLabel;
}

export function timestampDayKey(timestamp: number): string {
  return dayKey(new Date(timestamp));
}

/** The 42 day-keys (6 weeks, Monday first) shown for a month. */
export function monthGrid(year: number, month: number): string[] {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    return dayKey(date);
  });
}

/** "14:00" from a Date. */
export function timeLabel(date: Date): string {
  return `${`${date.getHours()}`.padStart(2, '0')}:${`${date.getMinutes()}`.padStart(2, '0')}`;
}
