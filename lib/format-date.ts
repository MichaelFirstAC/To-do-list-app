const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export function formatShortDate(date: Date | string | number) {
  const value = new Date(date);
  const month = MONTHS[value.getUTCMonth()];
  const day = value.getUTCDate();

  return `${month} ${day}`;
}