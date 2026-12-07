import type {Locale} from '@/i18n/routing';

/** Local calendars where Gregorian month names feel foreign. */
const calendars = {
  fa: 'persian',
} as const satisfies Partial<Record<Locale, string>>;

export function calendarForLocale(locale: string) {
  return (locale in calendars ? calendars[locale as keyof typeof calendars] : 'gregory');
}

/** Format `YYYY-MM` for UI. Keeps Gregorian `dateTime` values elsewhere. */
export function formatMonthYear(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    calendar: calendarForLocale(locale),
    timeZone: 'UTC',
  }).format(new Date(`${value}-01T00:00:00Z`));
}

/** Format a Gregorian year in the locale calendar (e.g. ۱۴۰۴ for fa). */
export function formatYear(year: number, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    calendar: calendarForLocale(locale),
    timeZone: 'UTC',
  }).format(new Date(`${year}-07-01T00:00:00Z`));
}
