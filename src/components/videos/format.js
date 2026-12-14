// "2026-12-14" -> "December 14, 2026". Parsed as a calendar date, not a UTC
// instant, so the day does not shift in timezones west of UTC.
export function formatVideoDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
