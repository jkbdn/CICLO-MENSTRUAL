import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Line, Path, Text as SvgText } from "react-native-svg";
import { getPhaseForCycleDay } from "../domain/cycle";
import { phaseEducation } from "../domain/cycleEducation";
import { colors, phaseColors, spacing } from "../theme";

const phaseLabels = [
  { phase: "menstruation", label: "Menstruacion" },
  { phase: "follicular", label: "Folicular" },
  { phase: "ovulation", label: "Ovulacion" },
  { phase: "luteal", label: "Lutea" }
];

const size = 320;
const center = size / 2;
const outerRadius = 138;
const innerRadius = 104;
const labelRadius = 152;
const markerRadius = 121;
const WheelText = SvgText;

export function CycleWheelChart({
  cycleDay,
  cycleLength,
  bleedingLength,
  phase,
  source
}) {
  const safeCycleLength = Math.max(21, Math.min(cycleLength, 40));
  const safeBleedingLength = Math.max(1, Math.min(bleedingLength, 10));
  const displayDay = Math.max(1, Math.min(cycleDay, safeCycleLength));
  const segmentAngle = 360 / safeCycleLength;
  const markerAngle = -90 + (displayDay - 0.5) * segmentAngle;
  const marker = polarToCartesian(center, center, markerRadius, markerAngle);

  return (
    <View style={styles.container}>
      <Svg height={size} viewBox={`0 0 ${size} ${size}`} width="100%">
        <Circle cx={center} cy={center} fill={colors.surfaceAlt} r={innerRadius - 7} />
        {Array.from({ length: safeCycleLength }).map((_, index) => {
          const day = index + 1;
          const dayPhase = getPhaseForCycleDay(day, safeCycleLength, safeBleedingLength);
          const startAngle = -90 + index * segmentAngle + 0.45;
          const endAngle = -90 + (index + 1) * segmentAngle - 0.45;
          const label = polarToCartesian(center, center, (outerRadius + innerRadius) / 2, startAngle + segmentAngle / 2);

          return (
            <G key={day}>
              <Path
                d={describeDonutSegment(center, center, innerRadius, outerRadius, startAngle, endAngle)}
                fill={phaseColors[dayPhase]}
                stroke={colors.surface}
                strokeWidth={1}
              />
              <WheelText
                fill={colors.text}
                fontSize={safeCycleLength > 32 ? 8 : 10}
                fontWeight="800"
                textAnchor="middle"
                x={label.x}
                y={label.y + 3}
              >
                {day}
              </WheelText>
            </G>
          );
        })}

        <Circle cx={center} cy={center} fill={colors.surface} r={72} stroke={phaseColors[phase]} strokeWidth={3} />
        <WheelText fill={colors.muted} fontSize={11} fontWeight="800" textAnchor="middle" x={center} y={center - 18}>
          HOY
        </WheelText>
        <WheelText fill={colors.text} fontSize={28} fontWeight="900" textAnchor="middle" x={center} y={center + 11}>
          Dia {displayDay}
        </WheelText>
        <WheelText fill={colors.muted} fontSize={11} fontWeight="800" textAnchor="middle" x={center} y={center + 32}>
          {source === "real" ? "dato real" : "estimado"}
        </WheelText>

        <Line
          stroke={colors.text}
          strokeLinecap="round"
          strokeOpacity={0.32}
          strokeWidth={2}
          x1={center}
          x2={marker.x}
          y1={center}
          y2={marker.y}
        />
        <Circle cx={marker.x} cy={marker.y} fill={colors.teal} r={9} stroke={colors.surface} strokeWidth={4} />
        <Circle cx={marker.x} cy={marker.y} fill={colors.text} r={3} />

        {phaseLabels.map(({ phase: labelPhase, label }) => {
          const angle = getPhaseLabelAngle(labelPhase, safeCycleLength, safeBleedingLength);
          const point = polarToCartesian(center, center, labelRadius, angle);

          return (
            <WheelText
              fill={labelPhase === phase ? colors.text : colors.muted}
              fontSize={11}
              fontWeight={labelPhase === phase ? "900" : "700"}
              key={labelPhase}
              textAnchor="middle"
              x={point.x}
              y={point.y + 4}
            >
              {label}
            </WheelText>
          );
        })}
      </Svg>

      <View style={styles.summary}>
        <View style={[styles.phaseDot, { backgroundColor: phaseColors[phase] }]} />
        <View style={styles.summaryText}>
          <Text style={styles.title}>{phaseEducation[phase].name}</Text>
          <Text style={styles.body}>
            El punto marca automaticamente tu dia actual dentro del ciclo y la fase estimada segun tus registros.
          </Text>
        </View>
      </View>

      <View style={styles.legend}>
        {phaseLabels.map(({ phase: itemPhase, label }) => (
          <View key={itemPhase} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: phaseColors[itemPhase] }]} />
            <Text style={styles.legendText}>{label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function getPhaseLabelAngle(phase, cycleLength, bleedingLength) {
  const days = Array.from({ length: cycleLength })
    .map((_, index) => index + 1)
    .filter((day) => getPhaseForCycleDay(day, cycleLength, bleedingLength) === phase);

  if (!days.length) {
    return -90;
  }

  const middleDay = (days[0] + days[days.length - 1]) / 2;
  return -90 + (middleDay - 0.5) * (360 / cycleLength);
}

function describeDonutSegment(cx, cy, innerR, outerR, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${innerStart.x} ${innerStart.y}`,
    "Z"
  ].join(" ");
}

function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians)
  };
}

const styles = StyleSheet.create({
  body: {
    color: colors.muted,
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2
  },
  container: {
    alignItems: "center"
  },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    justifyContent: "center",
    marginTop: spacing.md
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
  phaseDot: {
    borderRadius: 999,
    height: 14,
    marginTop: 3,
    width: 14
  },
  summary: {
    alignItems: "flex-start",
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.md,
    width: "100%"
  },
  summaryText: {
    flex: 1
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "900"
  }
});
