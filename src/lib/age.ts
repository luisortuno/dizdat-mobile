export const MIN_AGE = 13;

export type AgeCheck = 'ok' | 'too_young' | 'invalid';

/**
 * Neutral age gate. Year and month only; the date is never stored, only the
 * yes/no result. When the birthday month is the current month we cannot know
 * the day, so we treat the birthday as not reached yet (conservative).
 */
export function checkAge(year: number, month: number, today: Date = new Date()): AgeCheck {
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  if (!Number.isInteger(year) || !Number.isInteger(month)) return 'invalid';
  if (month < 1 || month > 12 || year < currentYear - 120 || year > currentYear) return 'invalid';
  let age = currentYear - year;
  if (month >= currentMonth) age -= 1;
  return age >= MIN_AGE ? 'ok' : 'too_young';
}
