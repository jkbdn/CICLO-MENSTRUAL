import { Download, FileText, Fingerprint, LockKeyhole, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { Card } from "../components/Card";
import { ScreenHeader, ScreenScroll, SectionTitle } from "../components/Screen";
import { UserProfile } from "../domain/types";
import { colors, spacing } from "../theme";

interface ProfileScreenProps {
  profile: UserProfile;
}

export function ProfileScreen({ profile }: ProfileScreenProps) {
  const [pinEnabled, setPinEnabled] = useState(profile.pinEnabled);
  const [biometricEnabled, setBiometricEnabled] = useState(profile.biometricEnabled);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScreenScroll>
      <ScreenHeader
        eyebrow="Perfil y privacidad"
        title={profile.displayName}
        subtitle="Datos sensibles protegidos por defecto y exportables para consulta."
      />

      <Card>
        <SettingRow
          Icon={LockKeyhole}
          label="Bloqueo con PIN"
          onValueChange={setPinEnabled}
          value={pinEnabled}
        />
        <SettingRow
          Icon={Fingerprint}
          label="Biometria"
          onValueChange={setBiometricEnabled}
          value={biometricEnabled}
        />
        <SettingRow
          Icon={FileText}
          label="Modo oscuro"
          onValueChange={setDarkMode}
          value={darkMode}
        />
      </Card>

      <SectionTitle title="Exportacion" helper="Resumen legible para llevar al medico o revisar fuera de la app." />
      <View style={styles.actionGrid}>
        <ActionButton Icon={Download} label="CSV" />
        <ActionButton Icon={FileText} label="PDF" />
      </View>

      <SectionTitle title="Consentimiento" />
      <Card subtle>
        <Text style={styles.body}>
          La app guarda informacion de salud menstrual, sintomas, notas y medicacion. El uso es personal y orientativo.
          Puedes exportar o borrar tus datos cuando quieras.
        </Text>
        <Text style={styles.bodyStrong}>
          Consulta con un profesional si los sintomas son intensos, nuevos, persistentes o empeoran.
        </Text>
      </Card>

      <SectionTitle title="Zona de datos" />
      <Pressable style={styles.deleteButton}>
        <Trash2 color={colors.danger} size={18} />
        <Text style={styles.deleteText}>Borrar todos los datos</Text>
      </Pressable>
    </ScreenScroll>
  );
}

function SettingRow({
  Icon,
  label,
  value,
  onValueChange
}: {
  Icon: typeof LockKeyhole;
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingLabel}>
        <Icon color={colors.teal} size={20} />
        <Text style={styles.settingText}>{label}</Text>
      </View>
      <Switch onValueChange={onValueChange} thumbColor={colors.surface} trackColor={{ false: colors.border, true: colors.teal }} value={value} />
    </View>
  );
}

function ActionButton({ Icon, label }: { Icon: typeof Download; label: string }) {
  return (
    <Pressable style={styles.actionButton}>
      <Icon color={colors.teal} size={20} />
      <Text style={styles.actionText}>Exportar {label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 52,
    paddingHorizontal: spacing.md
  },
  actionGrid: {
    flexDirection: "row",
    gap: spacing.md
  },
  actionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "900"
  },
  body: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21
  },
  bodyStrong: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 21,
    marginTop: spacing.md
  },
  deleteButton: {
    alignItems: "center",
    backgroundColor: "#FBEDEC",
    borderColor: "#F2C6C2",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 52
  },
  deleteText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "900"
  },
  settingLabel: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  settingRow: {
    alignItems: "center",
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.md
  },
  settingText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  }
});
