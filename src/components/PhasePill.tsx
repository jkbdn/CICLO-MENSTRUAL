import { StyleSheet, Text, View } from "react-native";
import { phaseEducation } from "../domain/cycleEducation";
import { CyclePhase } from "../domain/types";
import { colors, phaseColors, radius, spacing } from "../theme";

interface PhasePillProps {
  phase: CyclePhase;
  source?: "real" | "estimated";
}

export function PhasePill({ phase, source = "estimated" }: PhasePillProps) {
  return (
    <View style={[styles.pill, { backgroundColor: phaseColors[phase] }]}>
      <Text style={styles.text}>{phaseEducation[phase].shortName}</Text>
      <Text style={styles.source}>{source === "real" ? "real" : "estimado"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: radius.md,
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  source: {
    color: colors.text,
    fontSize: 11,
    fontWeight: "700",
    opacity: 0.75
  },
  text: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800"
  }
});
