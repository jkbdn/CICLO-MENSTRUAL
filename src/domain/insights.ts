import {
  DashboardMetrics,
  ISODate,
  MenstrualCycle,
  PatternInsight,
  SymptomRecord,
  TachycardiaEpisode
} from "./types";
import { predictCycle } from "./cycle";

export function buildDashboardMetrics(params: {
  today: ISODate;
  cycles: MenstrualCycle[];
  symptoms: SymptomRecord[];
  tachycardiaEpisodes: TachycardiaEpisode[];
  averageCycleLength: number;
  averageBleedingLength: number;
}): DashboardMetrics {
  const prediction = predictCycle(params.cycles, params.today, {
    averageCycleLength: params.averageCycleLength,
    averageBleedingLength: params.averageBleedingLength
  });
  const weekSymptoms = params.symptoms.filter((record) => daysBetween(record.date, params.today) <= 6);
  const dominant = findDominantSymptom(weekSymptoms);
  const migraineDays = new Set(
    weekSymptoms
      .filter((record) => record.symptomKey === "migraineIntensity" && record.intensity > 0)
      .map((record) => record.date)
  );

  return {
    currentPhase: prediction.phase,
    cycleDay: prediction.cycleDay,
    nextPeriodStart: prediction.nextPeriodStart,
    averageCycleLength: prediction.averageCycleLength,
    dominantSymptomLabel: dominant,
    tachycardiaEpisodeCount: params.tachycardiaEpisodes.filter(
      (episode) => daysBetween(episode.date, params.today) <= 6
    ).length,
    migraineDayCount: migraineDays.size,
    averageSymptomIntensity: average(weekSymptoms.map((record) => record.intensity))
  };
}

export function buildPatternInsights(params: {
  today: ISODate;
  cycles: MenstrualCycle[];
  symptoms: SymptomRecord[];
  tachycardiaEpisodes: TachycardiaEpisode[];
  averageCycleLength: number;
  averageBleedingLength: number;
}): PatternInsight[] {
  const insights: PatternInsight[] = [];
  const lutealMigraines = params.symptoms.filter((record) => {
    if (record.symptomKey !== "migraineIntensity" || record.intensity < 4) {
      return false;
    }

    const prediction = predictCycle(params.cycles, record.date, {
      averageCycleLength: params.averageCycleLength,
      averageBleedingLength: params.averageBleedingLength
    });
    return prediction.phase === "luteal";
  });

  if (lutealMigraines.length >= 2) {
    insights.push({
      id: "luteal-migraine",
      tone: "info",
      title: "Migraña y fase lutea",
      body: "Has registrado migraña varios dias en fase lutea. Puede ser util revisarlo en el historico o compartirlo en consulta."
    });
  }

  const prePeriodTachy = params.tachycardiaEpisodes.filter((episode) => {
    const prediction = predictCycle(params.cycles, episode.date, {
      averageCycleLength: params.averageCycleLength,
      averageBleedingLength: params.averageBleedingLength
    });
    return prediction.daysUntilNextPeriod >= 0 && prediction.daysUntilNextPeriod <= 5;
  });

  if (prePeriodTachy.length >= 2) {
    insights.push({
      id: "pre-period-palpitations",
      tone: "care",
      title: "Palpitaciones antes del sangrado",
      body: "Tus episodios de taquicardia parecen concentrarse antes de la menstruacion. Observa si se repite en el proximo ciclo."
    });
  }

  const severeSymptoms = params.symptoms.filter((record) => record.intensity >= 8);
  if (severeSymptoms.length > 0) {
    insights.push({
      id: "severe-symptoms",
      tone: "medical",
      title: "Sintomas intensos",
      body: "Si un sintoma es intenso, nuevo, persistente o empeora, consulta con un profesional sanitario. La app no emite diagnosticos."
    });
  }

  return insights;
}

function findDominantSymptom(records: SymptomRecord[]): string {
  if (!records.length) {
    return "Sin datos aun";
  }

  const totals = new Map<string, { label: string; score: number }>();
  records.forEach((record) => {
    const current = totals.get(record.symptomKey) ?? { label: record.label, score: 0 };
    totals.set(record.symptomKey, { label: record.label, score: current.score + record.intensity });
  });

  return [...totals.values()].sort((a, b) => b.score - a.score)[0].label;
}

function average(values: number[]): number {
  if (!values.length) {
    return 0;
  }

  return Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1));
}

function daysBetween(date: ISODate, today: ISODate): number {
  const start = new Date(`${date}T00:00:00`).getTime();
  const end = new Date(`${today}T00:00:00`).getTime();
  return Math.abs(Math.round((end - start) / (24 * 60 * 60 * 1000)));
}
