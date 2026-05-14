import Svg, { Circle, Line, Polyline, Rect } from "react-native-svg";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";
import { colors, radius, spacing } from "../theme";

interface PointDatum {
  date: string;
  value: number;
}

interface BarDatum {
  label: string;
  value: number;
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <Card>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      <View style={styles.chart}>{children}</View>
    </Card>
  );
}

export function MiniLineChart({ data, color = colors.teal }: { data: PointDatum[]; color?: string }) {
  const width = 292;
  const height = 118;
  const padding = 12;
  const values = data.map((item) => item.value);
  const max = Math.max(...values, 10);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);
  const points = data.map((item, index) => {
    const x = padding + (index / Math.max(data.length - 1, 1)) * (width - padding * 2);
    const y = height - padding - ((item.value - min) / span) * (height - padding * 2);
    return { x, y, label: item.date, value: item.value };
  });

  return (
    <View>
      <Svg height={height} viewBox={`0 0 ${width} ${height}`} width="100%">
        <Line x1={padding} x2={width - padding} y1={height - padding} y2={height - padding} stroke={colors.border} />
        <Line x1={padding} x2={width - padding} y1={padding} y2={padding} stroke={colors.border} strokeDasharray="4 6" />
        <Polyline
          fill="none"
          points={points.map((point) => `${point.x},${point.y}`).join(" ")}
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={4}
        />
        {points.map((point) => (
          <Circle cx={point.x} cy={point.y} fill={colors.surface} key={`${point.label}-${point.value}`} r={4} stroke={color} strokeWidth={3} />
        ))}
      </Svg>
      <View style={styles.axisLabels}>
        {data.map((item) => (
          <Text key={item.date} style={styles.axisText}>
            {item.date}
          </Text>
        ))}
      </View>
    </View>
  );
}

export function MiniBarChart({ data, color = colors.coral }: { data: PointDatum[]; color?: string }) {
  const width = 292;
  const height = 118;
  const padding = 12;
  const max = Math.max(...data.map((item) => item.value), 10);
  const barWidth = (width - padding * 2) / data.length - 8;

  return (
    <View>
      <Svg height={height} viewBox={`0 0 ${width} ${height}`} width="100%">
        <Line x1={padding} x2={width - padding} y1={height - padding} y2={height - padding} stroke={colors.border} />
        {data.map((item, index) => {
          const x = padding + index * ((width - padding * 2) / data.length) + 4;
          const barHeight = ((height - padding * 2) * item.value) / max;
          const y = height - padding - barHeight;
          return (
            <Rect
              fill={color}
              height={barHeight}
              key={`${item.date}-${item.value}`}
              opacity={0.82}
              rx={6}
              width={barWidth}
              x={x}
              y={y}
            />
          );
        })}
      </Svg>
      <View style={styles.axisLabels}>
        {data.map((item) => (
          <Text key={item.date} style={styles.axisText}>
            {item.date}
          </Text>
        ))}
      </View>
    </View>
  );
}

export function HorizontalComparison({ data }: { data: BarDatum[] }) {
  const max = Math.max(...data.map((item) => item.value), 1);
  return (
    <View style={styles.comparison}>
      {data.map((item, index) => (
        <View key={item.label} style={styles.comparisonRow}>
          <Text style={styles.comparisonLabel}>{item.label}</Text>
          <View style={styles.track}>
            <View
              style={[
                styles.trackValue,
                {
                  width: `${(item.value / max) * 100}%`,
                  backgroundColor: [colors.menstrual, colors.follicular, colors.ovulation, colors.luteal][index]
                }
              ]}
            />
          </View>
          <Text style={styles.comparisonValue}>{item.value}/10</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  axisLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xs
  },
  axisText: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "700"
  },
  chart: {
    marginTop: spacing.md
  },
  comparison: {
    gap: spacing.md
  },
  comparisonLabel: {
    color: colors.text,
    flex: 0.34,
    fontSize: 12,
    fontWeight: "700"
  },
  comparisonRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  comparisonValue: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    width: 38
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: spacing.xs
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800"
  },
  track: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    flex: 1,
    height: 12,
    overflow: "hidden"
  },
  trackValue: {
    borderRadius: radius.sm,
    height: "100%"
  }
});
