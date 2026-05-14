import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../theme";

interface SymptomScaleProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  helper?: string;
}

const steps = [0, 2, 4, 6, 8, 10];

export function SymptomScale({ label, value, onChange, helper }: SymptomScaleProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}/10</Text>
      </View>
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
      <View style={styles.steps}>
        {steps.map((step) => {
          const selected = step === value;
          return (
            <Pressable
              accessibilityLabel={`${label} intensidad ${step}`}
              key={step}
              onPress={() => onChange(step)}
              style={[styles.step, selected && styles.selectedStep]}
            >
              <Text style={[styles.stepText, selected && styles.selectedStepText]}>{step}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  helper: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17
  },
  label: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  selectedStep: {
    backgroundColor: colors.teal,
    borderColor: colors.teal
  },
  selectedStepText: {
    color: colors.surface
  },
  step: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 38,
    justifyContent: "center",
    width: 43
  },
  stepText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800"
  },
  steps: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  value: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: "800"
  }
});
