import { BarChart3, CalendarDays, Home, LucideIcon, PlusCircle, User } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

export type TabKey = "home" | "calendar" | "log" | "charts" | "profile";

interface NavItem {
  key: TabKey;
  label: string;
  Icon: LucideIcon;
}

const items: NavItem[] = [
  { key: "home", label: "Inicio", Icon: Home },
  { key: "calendar", label: "Calendario", Icon: CalendarDays },
  { key: "log", label: "Registrar", Icon: PlusCircle },
  { key: "charts", label: "Graficos", Icon: BarChart3 },
  { key: "profile", label: "Perfil", Icon: User }
];

interface BottomNavProps {
  active: TabKey;
  onChange: (tab: TabKey) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <View style={styles.container}>
      {items.map(({ key, label, Icon }) => {
        const selected = key === active;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={key}
            onPress={() => onChange(key)}
            style={[styles.item, selected && styles.activeItem]}
          >
            <Icon color={selected ? colors.teal : colors.muted} size={21} strokeWidth={2.3} />
            <Text style={[styles.label, selected && styles.activeLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  activeItem: {
    backgroundColor: colors.surfaceAlt
  },
  activeLabel: {
    color: colors.teal
  },
  container: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderTopWidth: 1,
    flexDirection: "row",
    gap: spacing.xs,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm
  },
  item: {
    alignItems: "center",
    borderRadius: 8,
    flex: 1,
    gap: 3,
    justifyContent: "center",
    minHeight: 58
  },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "700"
  }
});
