import { AlertTriangle, HeartPulse, NotebookPen } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { ChartCard, MiniBarChart } from "../components/ChartCard";
import { MetricCard } from "../components/MetricCard";
import { PhasePill } from "../components/PhasePill";
import { ScreenHeader, ScreenScroll, SectionTitle } from "../components/Screen";
import { dailySymptomIntensity } from "../data/mockData";
import { predictCycle } from "../domain/cycle";
import { phaseEducation } from "../domain/cycleEducation";
import { buildDashboardMetrics, buildPatternInsights } from "../domain/insights";
import { ISODate, MenstrualCycle, SymptomRecord, TachycardiaEpisode, UserProfile } from "../domain/types";
import { colors, phaseColors, spacing } from "../theme";
import { formatShortDate } from "../utils/format";

interface DashboardScreenProps {
  profile: UserProfile;
  cycles: MenstrualCycle[];
  symptoms: SymptomRecord[];
  tachycardiaEpisodes: TachycardiaEpisode[];
  today: ISODate;
}

export function DashboardScreen({
  profile,
  cycles,
  symptoms,
  tachycardiaEpisodes,
  today
}: DashboardScreenProps) {
  const prediction = predictCycle(cycles, today, {
    averageCycleLength: profile.averageCycleLength,
    averageBleedingLength: profile.averageBleedingLength
  });
  const education = phaseEducation[prediction.phase];
  const metrics = buildDashboardMetrics({
    today,
    cycles,
    symptoms,
    tachycardiaEpisodes,
    averageCycleLength: profile.averageCycleLength,
    averageBleedingLength: profile.averageBleedingLength
  });
  const insights = buildPatternInsights({
    today,
    cycles,
    symptoms,
    tachycardiaEpisodes,
    averageCycleLength: profile.averageCycleLength,
    averageBleedingLength: profile.averageBleedingLength
  });

  return (
    <ScreenScroll>
      <ScreenHeader
        eyebrow="Diario inteligente"
        title={`Hola, ${profile.displayName}`}
        subtitle="Una lectura visual de tu ciclo y tus sintomas recientes."
      />

      <Card style={[styles.phaseCard, { borderColor: phaseColors[prediction.phase] }]}>
        <View style={styles.phaseHeader}>
          <PhasePill phase={prediction.phase} source={prediction.source} />
          <Text style={styles.cycleDay}>Dia {prediction.cycleDay}</Text>
        </View>
        <Text style={styles.phaseTitle}>{education.name}</Text>
        <Text style={styles.phaseText}>{education.hormoneSummary}</Text>
        <Text style={styles.phaseText}>{education.possibleSymptoms}</Text>
        <View style={styles.noteRow}>
          <NotebookPen color={colors.teal} size={18} />
          <Text style={styles.noteText}>{education.disclaimer}</Text>
        </View>
      </Card>

      <View style={styles.metricGrid}>
        <MetricCard
          accent={colors.coral}
          hint={`en ${prediction.daysUntilNextPeriod} dias`}
          label="Proxima regla"
          value={formatShortDate(metrics.nextPeriodStart)}
        />
        <MetricCard
          accent={colors.blue}
          hint="calculada con registros reales"
          label="Ciclo medio"
          value={`${metrics.averageCycleLength} dias`}
        />
      </View>
      <View style={styles.metricGrid}>
        <MetricCard
          accent={colors.amber}
          hint="ultimos 7 dias"
          label="Sintoma dominante"
          value={metrics.dominantSymptomLabel}
        />
        <MetricCard
          accent={colors.teal}
          hint="episodios registrados"
          label="Taquicardia"
          value={`${metrics.tachycardiaEpisodeCount}`}
        />
      </View>
      <View style={styles.metricGrid}>
        <MetricCard
          accent={colors.green}
          hint="dias con intensidad mayor que 0"
          label="Migraña"
          value={`${metrics.migraineDayCount} dias`}
        />
        <MetricCard
          accent={colors.luteal}
          hint="promedio semanal"
          label="Intensidad"
          value={`${metrics.averageSymptomIntensity}/10`}
        />
      </View>

      <ChartCard
        subtitle="Resumen simple para detectar picos antes de ir al detalle."
        title="Intensidad de sintomas por dia"
      >
        <MiniBarChart color={colors.coral} data={dailySymptomIntensity} />
      </ChartCard>

      <SectionTitle
        helper="La app puede sugerir patrones, pero nunca diagnosticos."
        title="Avisos suaves"
      />
      {insights.map((insight) => (
        <Card key={insight.id} subtle={insight.tone !== "medical"}>
          <View style={styles.insightHeader}>
            {insight.tone === "medical" ? (
              <AlertTriangle color={colors.danger} size={19} />
            ) : (
              <HeartPulse color={colors.teal} size={19} />
            )}
            <Text style={styles.insightTitle}>{insight.title}</Text>
          </View>
          <Text style={styles.insightBody}>{insight.body}</Text>
        </Card>
      ))}

      <Card subtle>
        <Text style={styles.disclaimer}>
          Esta herramienta es un diario personal de salud. No diagnostica, no predice enfermedades y no sustituye
          una consulta medica.
        </Text>
      </Card>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  cycleDay: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "900"
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19
  },
  insightBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm
  },
  insightHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  insightTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  metricGrid: {
    flexDirection: "row",
    gap: spacing.md
  },
  noteRow: {
    alignItems: "flex-start",
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.md
  },
  noteText: {
    color: colors.muted,
    flex: 1,
    fontSize: 13,
    lineHeight: 18
  },
  phaseCard: {
    borderWidth: 2
  },
  phaseHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  phaseText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.sm
  },
  phaseTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 30,
    marginTop: spacing.lg
  }
});
