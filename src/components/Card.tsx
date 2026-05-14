import { PropsWithChildren } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { colors, radius, shadow, spacing } from "../theme";

interface CardProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
  subtle?: boolean;
}

export function Card({ children, style, subtle = false }: CardProps) {
  return <View style={[styles.card, subtle && styles.subtle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.lg,
    ...shadow
  },
  subtle: {
    backgroundColor: colors.surfaceAlt,
    shadowOpacity: 0,
    elevation: 0
  }
});
