import { ISODate } from "../domain/types";

export function formatShortDate(date: ISODate): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short"
  }).format(new Date(`${date}T00:00:00`));
}

export function formatMonthTitle(date: ISODate): string {
  const value = new Intl.DateTimeFormat("es-ES", {
    month: "long",
    year: "numeric"
  }).format(new Date(`${date}T00:00:00`));

  return value.charAt(0).toUpperCase() + value.slice(1);
}
