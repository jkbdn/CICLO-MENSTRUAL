import { Pressable, StyleSheet, Text, View } from "react-native";
import { CalendarCell } from "../domain/cycle";
import { ISODate } from "../domain/types";
import { colors, phaseColors, radius, spacing } from "../theme";

const weekDays = ["L", "M", "X", "J", "V", "S", "D"];

interface MiniCalendarProps {
  cells: CalendarCell[];
  selectedDate: ISODate;
  onSelectDate: (date: ISODate) => void;
}

export function MiniCalendar({ cells, selectedDate, onSelectDate }: MiniCalendarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.weekRow}>
        {weekDays.map((day) => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((cell) => {
          const selected = cell.date === selectedDate;
          const backgroundColor = cell.isPeriodDay
            ? phaseColors.menstruation
            : cell.isOvulationWindow
              ? phaseColors.ovulation
              : phaseColors[cell.phase];
          return (
            <Pressable
              accessibilityLabel={`${cell.date}, ${cell.phase}, dia ${cell.cycleDay}`}
              key={cell.date}
              onPress={() => onSelectDate(cell.date)}
              style={[
                styles.day,
                {
                  backgroundColor: cell.isCurrentMonth ? backgroundColor : colors.predicted,
                  opacity: cell.isCurrentMonth ? 1 : 0.44
                },
                cell.source === "real" && styles.realDay,
                selected && styles.selectedDay,
                cell.isToday && styles.today
              ]}
            >
              <Text style={[styles.dayText, selected && styles.selectedText]}>{cell.dayOfMonth}</Text>
              {cell.source === "estimated" ? <View style={styles.predictedDot} /> : <View style={styles.realDot} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function CalendarLegend() {
  const items = [
    ["Menstruacion", colors.menstrual],
    ["Folicular", colors.follicular],
    ["Ovulacion", colors.ovulation],
    ["Lutea", colors.luteal],
    ["Estimado", colors.predicted]
  ] as const;

  return (
    <View style={styles.legend}>
      {items.map(([label, color]) => (
        <View key={label} style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: color }]} />
          <Text style={styles.legendText}>{label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md
  },
  day: {
    alignItems: "center",
    aspectRatio: 1,
    borderColor: "transparent",
    borderRadius: radius.md,
    borderWidth: 2,
    justifyContent: "center",
    position: "relative",
    width: "13.2%"
  },
  dayText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4
  },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  legendDot: {
    borderRadius: 999,
    height: 10,
    width: 10
  },
  legendItem: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  legendText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  predictedDot: {
    backgroundColor: colors.muted,
    borderRadius: 999,
    bottom: 5,
    height: 4,
    opacity: 0.45,
    position: "absolute",
    width: 4
  },
  realDay: {
    borderColor: colors.real
  },
  realDot: {
    backgroundColor: colors.real,
    borderRadius: 999,
    bottom: 5,
    height: 5,
    position: "absolute",
    width: 5
  },
  selectedDay: {
    borderColor: colors.teal
  },
  selectedText: {
    color: colors.text
  },
  today: {
    shadowColor: colors.teal,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 3
  },
  weekDay: {
    color: colors.muted,
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center"
  },
  weekRow: {
    flexDirection: "row"
  }
});
