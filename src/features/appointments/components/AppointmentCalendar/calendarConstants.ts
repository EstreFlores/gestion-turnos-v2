import { PROFESSIONALS } from "@/features/appointments/data/professionals";

export const CALENDAR_WEEKDAY_LABELS = [
  "Lun",
  "Mar",
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
] as const;

export const CALENDAR_DAY_GRID_TEMPLATE_COLUMNS = `76px repeat(${PROFESSIONALS.length}, minmax(0, 1fr))`;
export const CALENDAR_WEEK_GRID_TEMPLATE_COLUMNS = `68px repeat(${CALENDAR_WEEKDAY_LABELS.length}, minmax(130px, 1fr))`;
export const CALENDAR_MONTH_GRID_TEMPLATE_COLUMNS = `repeat(${CALENDAR_WEEKDAY_LABELS.length}, minmax(0, 1fr))`;
