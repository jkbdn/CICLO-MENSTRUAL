import { CycleDay, CyclePhase, ISODate, MenstrualCycle } from "./types";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export interface CycleSettings {
  averageCycleLength: number;
  averageBleedingLength: number;
  minCycleLength?: number;
  maxCycleLength?: number;
}

export interface CyclePrediction {
  currentCycleStart: ISODate;
  nextPeriodStart: ISODate;
  ovulationDate: ISODate;
  fertileWindowStart: ISODate;
  fertileWindowEnd: ISODate;
  cycleDay: number;
  phase: CyclePhase;
  averageCycleLength: number;
  averageBleedingLength: number;
  daysUntilNextPeriod: number;
  source: "real" | "estimated";
}

export interface CalendarCell extends CycleDay {
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isOvulationWindow: boolean;
}

export function parseISODate(date: ISODate): Date {
  return new Date(`${date}T00:00:00`);
}

export function toISODate(date: Date): ISODate {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}` as ISODate;
}

export function addDays(date: ISODate, days: number): ISODate {
  const copy = parseISODate(date);
  copy.setDate(copy.getDate() + days);
  return toISODate(copy);
}

export function diffDays(from: ISODate, to: ISODate): number {
  return Math.round((parseISODate(to).getTime() - parseISODate(from).getTime()) / MS_PER_DAY);
}

export function sortCycles(cycles: MenstrualCycle[]): MenstrualCycle[] {
  return [...cycles].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function calculateAverageCycleLength(
  cycles: MenstrualCycle[],
  fallback = 28,
  min = 18,
  max = 60
): number {
  const sorted = sortCycles(cycles).filter((cycle) => cycle.source === "real");
  const lengths = sorted
    .slice(1)
    .map((cycle, index) => diffDays(sorted[index].startDate, cycle.startDate))
    .filter((length) => length >= min && length <= max);

  if (!lengths.length) {
    return fallback;
  }

  return Math.round(lengths.reduce((sum, length) => sum + length, 0) / lengths.length);
}

export function calculateAverageBleedingLength(cycles: MenstrualCycle[], fallback = 5): number {
  const lengths = cycles
    .filter((cycle) => cycle.source === "real" && cycle.endDate)
    .map((cycle) => diffDays(cycle.startDate, cycle.endDate as ISODate) + 1)
    .filter((length) => length >= 1 && length <= 14);

  if (!lengths.length) {
    return fallback;
  }

  return Math.round(lengths.reduce((sum, length) => sum + length, 0) / lengths.length);
}

export function getPhaseForCycleDay(
  cycleDay: number,
  cycleLength: number,
  bleedingLength: number
): CyclePhase {
  const ovulationDay = Math.max(bleedingLength + 2, cycleLength - 14 + 1);
  const ovulationWindowStart = Math.max(bleedingLength + 1, ovulationDay - 2);
  const ovulationWindowEnd = Math.min(cycleLength, ovulationDay + 1);

  if (cycleDay <= bleedingLength) {
    return "menstruation";
  }

  if (cycleDay >= ovulationWindowStart && cycleDay <= ovulationWindowEnd) {
    return "ovulation";
  }

  if (cycleDay < ovulationWindowStart) {
    return "follicular";
  }

  return "luteal";
}

export function predictCycle(
  cycles: MenstrualCycle[],
  today: ISODate,
  settings: CycleSettings
): CyclePrediction {
  const averageCycleLength = calculateAverageCycleLength(
    cycles,
    settings.averageCycleLength,
    settings.minCycleLength,
    settings.maxCycleLength
  );
  const averageBleedingLength = calculateAverageBleedingLength(
    cycles,
    settings.averageBleedingLength
  );
  const realCycles = sortCycles(cycles).filter((cycle) => cycle.source === "real");
  const lastRealCycle = [...realCycles].reverse().find((cycle) => cycle.startDate <= today) ?? realCycles[0];

  if (!lastRealCycle) {
    const start = addDays(today, -1);
    const next = addDays(start, averageCycleLength);
    return buildPrediction(start, next, today, averageCycleLength, averageBleedingLength, "estimated");
  }

  let currentStart = lastRealCycle.startDate;
  let nextPeriodStart = addDays(currentStart, averageCycleLength);
  let source: "real" | "estimated" = "real";

  while (today >= nextPeriodStart) {
    currentStart = nextPeriodStart;
    nextPeriodStart = addDays(currentStart, averageCycleLength);
    source = "estimated";
  }

  const nextRealCycle = realCycles.find((cycle) => cycle.startDate > currentStart);
  if (nextRealCycle && nextRealCycle.startDate > today) {
    nextPeriodStart = nextRealCycle.startDate;
  }

  return buildPrediction(
    currentStart,
    nextPeriodStart,
    today,
    averageCycleLength,
    averageBleedingLength,
    source
  );
}

export function buildCalendarMonth(
  year: number,
  monthIndex: number,
  cycles: MenstrualCycle[],
  today: ISODate,
  settings: CycleSettings
): CalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, monthIndex, 1 - startOffset);

  return Array.from({ length: 42 }).map((_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const iso = toISODate(date);
    const dayPrediction = predictCycle(cycles, iso, settings);
    const periodCycle = findPeriodForDate(cycles, iso);
    const isPredictedPeriod = !periodCycle && dayPrediction.phase === "menstruation";
    const cycleDay = diffDays(dayPrediction.currentCycleStart, iso) + 1;
    const phase = periodCycle ? "menstruation" : dayPrediction.phase;
    const source = periodCycle?.source ?? dayPrediction.source;

    return {
      date: iso,
      dayOfMonth: date.getDate(),
      isCurrentMonth: date.getMonth() === monthIndex,
      isToday: iso === today,
      cycleDay,
      phase,
      source,
      isPeriodDay: Boolean(periodCycle) || isPredictedPeriod,
      isOvulationWindow: phase === "ovulation"
    };
  });
}

export function findPeriodForDate(cycles: MenstrualCycle[], date: ISODate): MenstrualCycle | undefined {
  return sortCycles(cycles).find((cycle) => {
    const endDate =
      cycle.endDate ??
      addDays(cycle.startDate, cycle.source === "real" ? 4 : 4);
    return date >= cycle.startDate && date <= endDate;
  });
}

function buildPrediction(
  currentCycleStart: ISODate,
  nextPeriodStart: ISODate,
  today: ISODate,
  averageCycleLength: number,
  averageBleedingLength: number,
  source: "real" | "estimated"
): CyclePrediction {
  const cycleDay = diffDays(currentCycleStart, today) + 1;
  const ovulationDate = addDays(nextPeriodStart, -14);
  const fertileWindowStart = addDays(ovulationDate, -2);
  const fertileWindowEnd = addDays(ovulationDate, 1);
  const phase = getPhaseForCycleDay(cycleDay, averageCycleLength, averageBleedingLength);

  return {
    currentCycleStart,
    nextPeriodStart,
    ovulationDate,
    fertileWindowStart,
    fertileWindowEnd,
    cycleDay,
    phase,
    averageCycleLength,
    averageBleedingLength,
    daysUntilNextPeriod: diffDays(today, nextPeriodStart),
    source
  };
}
