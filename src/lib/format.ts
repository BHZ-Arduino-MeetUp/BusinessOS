/** Shared date/time formatting helpers for BusinessOS UI. */

/** Format an ISO `YYYY-MM-DD` date string as `dd/mm/aaaa`. */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("pt-BR");
}

/** Format a `Date` as a `HH:MM` time string. */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}
