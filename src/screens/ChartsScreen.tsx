import { Activity, CalendarHeart, Filter } from "lucide-react-native";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { ChartCard, HorizontalComparison, MiniBarChart, MiniLineChart } from "../components/ChartCard";
import { CycleWheelChart } from "../components/CycleWheelChart";
import { Chip, ScreenHeader, ScreenScroll, SectionTitle } from "../components/Screen";
import {
  dailySymptomIntensity,
  migraineEpisodes,
  phaseComparison,
  restingHeartRateTrend
} from "../data/mockData";
import { predictCycle } from "../domain/cycle";
import { buildPatternInsights } from "../domain/insights";
import { ISODate, MenstrualCycle, SymptomRecord, TachycardiaEpisode, UserProfile } from "../domain/types";
import { colors, spacing } from "../theme";
import { formatShortDate } from "../utils/format";

interface ChartsScreenProps {
  profile: UserProfile;
  cycles: MenstrualCycle[];
  symptoms: SymptomRecord[];
  tachycardiaEpisodes: TachycardiaEpisode[];
  today: ISODate;
}

const filters = ["7 dias", "Ultimo ciclo", "3 ciclos", "Migraña", "Fase lutea"];

export function ChartsScreen({ profile, cycles, symptoms, tachycardiaEpisodes, today }: ChartsScreenProps) {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const prediction = predictCycle(cycles, today, {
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
        eyebrow="Graficos y patrones"
        title="Lectura visual"
        subtitle="Cruza sintomas, fases y registros reales sin convertirlo en diagnostico."
      />

      <View style={styles.filterRow}>
        <Filter color={colors.muted} size={18} />
        {filters.map((filter) => (
          <Chip
            active={activeFilter === filter}
            key={filter}
            label={filter}
            onPress={() => setActiveFilter(filter)}
          />
        ))}
      </View>

      <ChartCard
        subtitle="Rueda orientativa del ciclo. El punto se mueve automaticamente con tus registros reales."
        title="Fase actual del ciclo"
      >
        <CycleWheelChart
          bleedingLength={prediction.averageBleedingLength}
          cycleDay={prediction.cycleDay}
          cycleLength={prediction.averageCycleLength}
          phase={prediction.phase}
          source={prediction.source}
        />
      </ChartCard>

      <ChartCard
        subtitle="Intensidad total registrada por dia en la ultima semana."
        title="Sintomas por dia"
      >
        <MiniBarChart color={colors.coral} data={dailySymptomIntensity} />
      </ChartCard>

      <ChartCard
        subtitle="Tendencia orientativa, util para compartir como contexto en consulta."
        title="Frecuencia cardiaca en reposo"
      >
        <MiniLineChart color={colors.teal} data={restingHeartRateTrend.map((item) => ({ date: item.date.slice(-2), value: item.value }))} />
      </ChartCard>

      <ChartCard
        subtitle="Promedio de intensidad por fase en los ciclos registrados."
        title="Sintomas por fase"
      >
        <HorizontalComparison data={phaseComparison} />
      </ChartCard>

      <Card>
        <View style={styles.cardHeader}>
          <CalendarHeart color={colors.coral} size={20} />
          <Text style={styles.cardTitle}>Dias con migraña</Text>
        </View>
        <View style={styles.migraineDays}>
          {migraineEpisodes.map((episode) => (
            <View key={episode.id} style={styles.migraineDay}>
              <Text style={styles.migraineDate}>{formatShortDate(episode.date)}</Text>
              <Text style={styles.migraineMeta}>
                {episode.intensity}/10 {episode.aura ? "con aura" : "sin aura"}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      <SectionTitle helper="Mensajes orientativos basados en registros, no en reglas diagnosticas." title="Patrones sugeridos" />
      {insights.map((insight) => (
        <Card key={insight.id} subtle>
          <View style={styles.cardHeader}>
            <Activity color={insight.tone === "medical" ? colors.danger : colors.teal} size={20} />
            <Text style={styles.cardTitle}>{insight.title}</Text>
          </View>
          <Text style={styles.patternBody}>{insight.body}</Text>
        </Card>
      ))}

      <SectionTitle title="Historico de ciclos" />
      <Card>
        {cycles
          .filter((cycle) => cycle.source === "real")
          .map((cycle, index, all) => {
            const next = all[index + 1];
            const cycleLength = next
              ? Math.round(
                  (new Date(`${next.startDate}T00:00:00`).getTime() -
                    new Date(`${cycle.startDate}T00:00:00`).getTime()) /
                    (24 * 60 * 60 * 1000)
                )
              : undefined;
            return (
              <View key={cycle.id} style={styles.cycleRow}>
                <View style={styles.cycleBullet} />
                <View style={styles.cycleTextBlock}>
                  <Text style={styles.cycleTitle}>
                    {formatShortDate(cycle.startDate)}
                    {cycle.endDate ? ` a ${formatShortDate(cycle.endDate)}` : " en curso"}
                  </Text>
                  <Text style={styles.cycleMeta}>
                    {cycleLength ? `${cycleLength} dias hasta el siguiente inicio` : "Ciclo actual"}
                  </Text>
                </View>
              </View>
            );
          })}
      </Card>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  cardHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800"
  },
  cycleBullet: {
    backgroundColor: colors.coral,
    borderRadius: 999,
    height: 10,
    marginTop: 5,
    width: 10
  },
  cycleMeta: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2
  },
  cycleRow: {
    flexDirection: "row",
    gap: spacing.md,
    paddingVertical: spacing.md
  },
  cycleTextBlock: {
    flex: 1
  },
  cycleTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800"
  },
  filterRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  migraineDate: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "900"
  },
  migraineDay: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    minWidth: 126,
    padding: spacing.md
  },
  migraineDays: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginTop: spacing.md
  },
  migraineMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3
  },
  patternBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm
  }
});
