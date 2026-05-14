import { CalendarPlus, CheckCircle2 } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { CalendarLegend, MiniCalendar } from "../components/MiniCalendar";
import { PhasePill } from "../components/PhasePill";
import { ScreenHeader, ScreenScroll, SectionTitle } from "../components/Screen";
import { buildCalendarMonth, predictCycle } from "../domain/cycle";
import { phaseEducation } from "../domain/cycleEducation";
import { ISODate, MenstrualCycle, SymptomRecord, UserProfile } from "../domain/types";
import { colors, phaseColors, spacing } from "../theme";
import { formatMonthTitle, formatShortDate } from "../utils/format";

interface CalendarScreenProps {
  profile: UserProfile;
  cycles: MenstrualCycle[];
  symptoms: SymptomRecord[];
  today: ISODate;
  selectedDate: ISODate;
  onSelectDate: (date: ISODate) => void;
  onMarkPeriodStart: () => void;
  onMarkPeriodEnd: () => void;
}

export function CalendarScreen({
  profile,
  cycles,
  symptoms,
  today,
  selectedDate,
  onSelectDate,
  onMarkPeriodStart,
  onMarkPeriodEnd
}: CalendarScreenProps) {
  const date = new Date(`${today}T00:00:00`);
  const cells = buildCalendarMonth(date.getFullYear(), date.getMonth(), cycles, today, {
    averageCycleLength: profile.averageCycleLength,
    averageBleedingLength: profile.averageBleedingLength
  });
  const selectedPrediction = predictCycle(cycles, selectedDate, {
    averageCycleLength: profile.averageCycleLength,
    averageBleedingLength: profile.averageBleedingLength
  });
  const selectedSymptoms = symptoms.filter((symptom) => symptom.date === selectedDate);
  const education = phaseEducation[selectedPrediction.phase];

  return (
    <ScreenScroll>
      <ScreenHeader
        eyebrow="Calendario menstrual"
        title={formatMonthTitle(today)}
        subtitle="Colores por fase, borde oscuro para dias reales y punto suave para estimaciones."
      />

      <Card>
        <View style={styles.actions}>
          <Pressable onPress={onMarkPeriodStart} style={styles.primaryAction}>
            <CalendarPlus color={colors.surface} size={18} />
            <Text style={styles.primaryActionText}>Inicio hoy</Text>
          </Pressable>
          <Pressable onPress={onMarkPeriodEnd} style={styles.secondaryAction}>
            <CheckCircle2 color={colors.teal} size={18} />
            <Text style={styles.secondaryActionText}>Fin hoy</Text>
          </Pressable>
        </View>
        <MiniCalendar cells={cells} onSelectDate={onSelectDate} selectedDate={selectedDate} />
        <CalendarLegend />
      </Card>

      <SectionTitle helper="Las predicciones se recalculan cuando registras una menstruacion real." title="Detalle del dia" />
      <Card style={{ borderColor: phaseColors[selectedPrediction.phase], borderWidth: 2 }}>
        <View style={styles.detailHeader}>
          <View>
            <Text style={styles.detailDate}>{formatShortDate(selectedDate)}</Text>
            <Text style={styles.detailMeta}>Dia {selectedPrediction.cycleDay} del ciclo</Text>
          </View>
          <PhasePill phase={selectedPrediction.phase} source={selectedPrediction.source} />
        </View>
        <Text style={styles.detailBody}>{education.selfCare}</Text>
        {selectedSymptoms.length ? (
          <View style={styles.symptomList}>
            {selectedSymptoms.map((symptom) => (
              <View key={symptom.id} style={styles.symptomRow}>
                <Text style={styles.symptomName}>{symptom.label}</Text>
                <Text style={styles.symptomScore}>{symptom.intensity}/10</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.emptyState}>Sin sintomas registrados para este dia.</Text>
        )}
      </Card>

      <SectionTitle title="Historico reciente" />
      {cycles
        .filter((cycle) => cycle.source === "real")
        .slice()
        .reverse()
        .slice(0, 4)
        .map((cycle, index, list) => {
          const previous = list[index + 1];
          const length = previous
            ? Math.abs(
                Math.round(
                  (new Date(`${cycle.startDate}T00:00:00`).getTime() -
                    new Date(`${previous.startDate}T00:00:00`).getTime()) /
                    (24 * 60 * 60 * 1000)
                )
              )
            : undefined;
          return (
            <Card key={cycle.id} subtle>
              <View style={styles.historyRow}>
                <View>
                  <Text style={styles.historyTitle}>
                    {formatShortDate(cycle.startDate)}
                    {cycle.endDate ? ` - ${formatShortDate(cycle.endDate)}` : " - en curso"}
                  </Text>
                  <Text style={styles.historyMeta}>{length ? `${length} dias de ciclo` : "Primer registro de la demo"}</Text>
                </View>
                <Text style={styles.realBadge}>real</Text>
              </View>
            </Card>
          );
        })}
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  detailBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.md
  },
  detailDate: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900"
  },
  detailHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  detailMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: spacing.xs
  },
  emptyState: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: spacing.md,
    padding: spacing.md
  },
  historyMeta: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 3
  },
  historyRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  historyTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  primaryAction: {
    alignItems: "center",
    backgroundColor: colors.teal,
    borderRadius: 8,
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 46
  },
  primaryActionText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "900"
  },
  realBadge: {
    backgroundColor: colors.text,
    borderRadius: 8,
    color: colors.surface,
    fontSize: 11,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  secondaryAction: {
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 46
  },
  secondaryActionText: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: "900"
  },
  symptomList: {
    gap: spacing.sm,
    marginTop: spacing.md
  },
  symptomName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800"
  },
  symptomRow: {
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: spacing.md
  },
  symptomScore: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: "900"
  }
});
