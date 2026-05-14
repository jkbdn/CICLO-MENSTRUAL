import { Save, ShieldAlert } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Card } from "../components/Card";
import { ScreenHeader, ScreenScroll, SectionTitle } from "../components/Screen";
import { SymptomScale } from "../components/SymptomScale";
import { ISODate } from "../domain/types";
import { colors, spacing } from "../theme";
import { formatShortDate } from "../utils/format";

interface ScaleDefinition {
  key: string;
  label: string;
  helper?: string;
}

const cardiovascularScales: ScaleDefinition[] = [
  { key: "palpitations", label: "Palpitaciones" },
  { key: "tachycardia", label: "Episodio de taquicardia" },
  { key: "dizziness", label: "Mareo" },
  { key: "shortnessOfBreath", label: "Falta de aire" },
  { key: "chestPain", label: "Dolor toracico", helper: "Busca ayuda urgente si es intenso, nuevo o se acompaña de otros signos de alarma." }
];

const migraineScales: ScaleDefinition[] = [
  { key: "headache", label: "Dolor de cabeza" },
  { key: "migraineIntensity", label: "Intensidad de migraña" },
  { key: "nausea", label: "Nauseas" },
  { key: "photophobia", label: "Fotofobia" }
];

const generalScales: ScaleDefinition[] = [
  { key: "periodPain", label: "Dolor menstrual" },
  { key: "fatigue", label: "Fatiga" },
  { key: "mood", label: "Estado de animo" },
  { key: "anxiety", label: "Ansiedad" },
  { key: "sleep", label: "Sueño alterado" },
  { key: "appetite", label: "Hambre o apetito" },
  { key: "bloating", label: "Hinchazon" },
  { key: "musclePain", label: "Dolor muscular" },
  { key: "stress", label: "Estres" },
  { key: "activity", label: "Actividad fisica" },
  { key: "hydration", label: "Hidratacion" }
];

interface LogScreenProps {
  today: ISODate;
}

export function LogScreen({ today }: LogScreenProps) {
  const [values, setValues] = useState<Record<string, number>>({
    palpitations: 2,
    tachycardia: 0,
    dizziness: 0,
    shortnessOfBreath: 0,
    chestPain: 0,
    headache: 2,
    migraineIntensity: 0,
    nausea: 0,
    photophobia: 0,
    periodPain: 4,
    fatigue: 4,
    mood: 2,
    anxiety: 2,
    sleep: 4,
    appetite: 2,
    bloating: 4,
    musclePain: 2,
    stress: 4,
    activity: 2,
    hydration: 6
  });
  const [aura, setAura] = useState(false);
  const [approximateTime, setApproximateTime] = useState("11:40");
  const [restingHeartRate, setRestingHeartRate] = useState("82");
  const [duration, setDuration] = useState("");
  const [medication, setMedication] = useState("");
  const [triggers, setTriggers] = useState("");
  const [tags, setTags] = useState("dia-2, trabajo");
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);

  const averageIntensity = useMemo(() => {
    const active = Object.values(values).filter((value) => value > 0);
    if (!active.length) {
      return 0;
    }
    return (active.reduce((sum, value) => sum + value, 0) / active.length).toFixed(1);
  }, [values]);

  function updateValue(key: string, value: number) {
    setSaved(false);
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <ScreenScroll>
      <ScreenHeader
        eyebrow="Registro diario"
        title={formatShortDate(today)}
        subtitle="Entrada rapida para sintomas, contexto, medicacion y notas."
      />

      <Card>
        <View style={styles.summaryRow}>
          <View style={styles.summaryBlock}>
            <Text style={styles.summaryLabel}>Promedio activo</Text>
            <Text style={styles.summaryValue}>{averageIntensity}/10</Text>
          </View>
          <View style={styles.summaryTimeBlock}>
            <Text style={styles.summaryLabel}>Hora</Text>
            <TextInput
              keyboardType="numbers-and-punctuation"
              onChangeText={setApproximateTime}
              style={styles.compactInput}
              value={approximateTime}
            />
          </View>
        </View>
      </Card>

      <SectionTitle title="Cardiovascular" />
      <Card>
        <View style={styles.inputRow}>
          <Text style={styles.inputLabel}>FC reposo</Text>
          <TextInput
            keyboardType="number-pad"
            onChangeText={setRestingHeartRate}
            placeholder="lpm"
            style={styles.input}
            value={restingHeartRate}
          />
        </View>
        <ScaleGroup definitions={cardiovascularScales} onChange={updateValue} values={values} />
        {values.chestPain >= 6 ? (
          <View style={styles.medicalNotice}>
            <ShieldAlert color={colors.danger} size={18} />
            <Text style={styles.medicalNoticeText}>
              Consulta con urgencia si el dolor toracico es intenso, nuevo, se irradia o aparece con falta de aire.
            </Text>
          </View>
        ) : null}
        <TextInput
          multiline
          onChangeText={setTriggers}
          placeholder="Desencadenantes percibidos"
          style={styles.textArea}
          value={triggers}
        />
      </Card>

      <SectionTitle title="Migraña" />
      <Card>
        <View style={styles.switchRow}>
          <Text style={styles.inputLabel}>Aura</Text>
          <Switch onValueChange={setAura} thumbColor={colors.surface} trackColor={{ false: colors.border, true: colors.teal }} value={aura} />
        </View>
        <ScaleGroup definitions={migraineScales} onChange={updateValue} values={values} />
        <View style={styles.twoColumns}>
          <TextInput
            onChangeText={setMedication}
            placeholder="Medicacion tomada"
            style={[styles.input, styles.flexInput]}
            value={medication}
          />
          <TextInput
            keyboardType="decimal-pad"
            onChangeText={setDuration}
            placeholder="Duracion"
            style={[styles.input, styles.flexInput]}
            value={duration}
          />
        </View>
      </Card>

      <SectionTitle title="Generales" />
      <Card>
        <ScaleGroup definitions={generalScales} onChange={updateValue} values={values} />
      </Card>

      <Card>
        <TextInput
          onChangeText={setTags}
          placeholder="Etiquetas personalizadas"
          style={styles.input}
          value={tags}
        />
        <TextInput
          multiline
          onChangeText={setComment}
          placeholder="Comentario libre"
          style={styles.textArea}
          value={comment}
        />
        <Pressable onPress={() => setSaved(true)} style={styles.saveButton}>
          <Save color={colors.surface} size={18} />
          <Text style={styles.saveText}>{saved ? "Guardado en demo" : "Guardar registro"}</Text>
        </Pressable>
      </Card>
    </ScreenScroll>
  );
}

function ScaleGroup({
  definitions,
  values,
  onChange
}: {
  definitions: ScaleDefinition[];
  values: Record<string, number>;
  onChange: (key: string, value: number) => void;
}) {
  return (
    <View style={styles.scaleGroup}>
      {definitions.map((definition) => (
        <SymptomScale
          helper={definition.helper}
          key={definition.key}
          label={definition.label}
          onChange={(value) => onChange(definition.key, value)}
          value={values[definition.key] ?? 0}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  compactInput: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
    width: 96,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    textAlign: "center"
  },
  flexInput: {
    flex: 1
  },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 14,
    minHeight: 46,
    paddingHorizontal: spacing.md
  },
  inputLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  inputRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "space-between",
    marginBottom: spacing.lg
  },
  medicalNotice: {
    alignItems: "flex-start",
    backgroundColor: "#FBEDEC",
    borderRadius: 8,
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
    padding: spacing.md
  },
  medicalNoticeText: {
    color: colors.danger,
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: colors.teal,
    borderRadius: 8,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    marginTop: spacing.md,
    minHeight: 48
  },
  saveText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "900"
  },
  scaleGroup: {
    gap: spacing.lg
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  summaryBlock: {
    flex: 1,
    minWidth: 0
  },
  summaryRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "space-between"
  },
  summaryTimeBlock: {
    alignItems: "flex-end",
    width: 104
  },
  summaryValue: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
    marginTop: spacing.xs
  },
  switchRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.lg
  },
  textArea: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 14,
    minHeight: 92,
    padding: spacing.md,
    textAlignVertical: "top",
    marginTop: spacing.md
  },
  twoColumns: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.lg
  }
});
