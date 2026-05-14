import { CyclePhase } from "./domain/types";

export const colors = {
  background: "#F6F8F7",
  surface: "#FFFFFF",
  surfaceAlt: "#EEF5F3",
  text: "#263238",
  muted: "#66757F",
  border: "#DCE5E1",
  coral: "#D95F59",
  teal: "#3C8D8A",
  blue: "#6B8FBC",
  amber: "#D9A441",
  green: "#6FAE75",
  danger: "#B94747",
  menstrual: "#F5B0AA",
  follicular: "#9ED9C5",
  ovulation: "#F1CA5C",
  luteal: "#A9BDE6",
  predicted: "#E6EBEF",
  real: "#263238"
};

export const phaseColors: Record<CyclePhase, string> = {
  menstruation: colors.menstrual,
  follicular: colors.follicular,
  ovulation: colors.ovulation,
  luteal: colors.luteal
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32
};

export const radius = {
  sm: 6,
  md: 8
};

export const shadow = {
  shadowColor: "#1D2B34",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 14,
  elevation: 3
};
