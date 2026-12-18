import { addDateOnlyDays } from "./goal-dates";

export type CompletedTaskProgress = {
  status: string;
  completedAt: Date | string | null;
};

function parseTimestamp(value: Date | string | null): Date | null {
  if (!value) return null;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function dateKeyInTimeZone(date: Date, timeZone: string): string {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
  } catch {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
  }

  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

/**
 * Buckets completed-task timestamps by calendar day in the user's IANA timezone.
 * The returned keys are date-only values suitable for display without UTC drift.
 */
export function weeklyProgressInTimeZone(
  progress: readonly CompletedTaskProgress[],
  now: Date = new Date(),
  timeZone = "UTC"
): { date: string; completed: number }[] {
  const today = dateKeyInTimeZone(now, timeZone);
  const days = Array.from({ length: 7 }, (_, index) =>
    addDateOnlyDays(today, index - 6)
  );
  const counts = new Map(days.map(day => [day, 0]));

  for (const item of progress) {
    if (item.status !== "completed") continue;
    const completedAt = parseTimestamp(item.completedAt);
    if (!completedAt) continue;
    const day = dateKeyInTimeZone(completedAt, timeZone);
    if (counts.has(day)) counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  return days.map(date => ({ date, completed: counts.get(date) ?? 0 }));
}
