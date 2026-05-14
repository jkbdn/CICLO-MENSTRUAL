import { StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";
import { colors, spacing } from "../theme";

interface MetricCardProps {
  label: string;
  value: string;
  hint?: string;
  accent?: string;
}

export function MetricCard({ label, value, hint, accent = colors.teal }: MetricCardProps) {
  return (
    <Card style={styles.card}>
      <View style={[styles.accent, { backgroundColor: accent }]} />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 126,
    paddingTop: spacing.md
  },
  accent: {
    borderRadius: 999,
    height: 6,
    marginBottom: spacing.md,
    width: 38
  },
  label: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 16,
    textTransform: "uppercase"
  },
  value: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 28,
    marginTop: spacing.sm
  },
  hint: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 16,
    marginTop: spacing.xs
  }
});
