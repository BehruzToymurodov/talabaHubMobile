import { Platform } from "react-native";

export type ThemeMode = "light" | "dark";

const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 36,
};

const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
};

const typography = {
  title: {
    fontSize: 28,
    fontWeight: "700" as const,
    letterSpacing: 0.2,
  },
  h2: {
    fontSize: 22,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 15,
    fontWeight: "400" as const,
  },
  bodyStrong: {
    fontSize: 15,
    fontWeight: "600" as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: "500" as const,
  },
};

const baseShadow = {
  shadowOffset: { width: 0, height: 8 },
  shadowRadius: 16,
  elevation: 6,
};

export const lightTheme = {
  mode: "light" as ThemeMode,
  colors: {
    background: "#F4F7FF",
    surface: "#FFFFFF",
    card: "#FFFFFF",
    text: "#0C1B3A",
    textMuted: "#51607D",
    primary: "#2A6CF6",
    primarySoft: "#DCE8FF",
    accent: "#2EC4B6",
    border: "#D6E1F4",
    success: "#21A464",
    warning: "#F3A233",
    danger: "#E5484D",
    shadow: "rgba(12, 24, 48, 0.12)",
  },
  spacing,
  radius,
  typography,
  shadow: {
    card: {
      ...baseShadow,
      shadowColor: "#0C1830",
      shadowOpacity: 0.12,
    },
  },
} as const;

export const darkTheme = {
  mode: "dark" as ThemeMode,
  colors: {
    background: "#0A1224",
    surface: "#0F1A33",
    card: "#131F3D",
    text: "#F5F7FF",
    textMuted: "#B6C0D9",
    primary: "#4B8BFF",
    primarySoft: "#1B2C55",
    accent: "#3AD6C7",
    border: "#1D2A4B",
    success: "#38C782",
    warning: "#F3B34B",
    danger: "#F07B80",
    shadow: "rgba(0, 0, 0, 0.4)",
  },
  spacing,
  radius,
  typography,
  shadow: {
    card: {
      ...baseShadow,
      shadowColor: "#000000",
      shadowOpacity: Platform.OS === "android" ? 0.5 : 0.3,
    },
  },
} as const;

export type Theme = typeof lightTheme;
