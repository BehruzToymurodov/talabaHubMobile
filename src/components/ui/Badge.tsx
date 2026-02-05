import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

type BadgeTone = "primary" | "success" | "warning" | "danger" | "neutral";

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

export const Badge: React.FC<BadgeProps> = ({ label, tone = "neutral" }) => {
  const { theme } = useTheme();

  const tones: Record<BadgeTone, { bg: string; text: string }> = {
    primary: { bg: theme.colors.primarySoft, text: theme.colors.primary },
    success: { bg: "rgba(33,164,100,0.15)", text: theme.colors.success },
    warning: { bg: "rgba(243,162,51,0.2)", text: theme.colors.warning },
    danger: { bg: "rgba(229,72,77,0.2)", text: theme.colors.danger },
    neutral: { bg: theme.colors.border, text: theme.colors.textMuted },
  };

  const palette = tones[tone];

  return (
    <View
      style={{
        backgroundColor: palette.bg,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        alignSelf: "flex-start",
      }}
    >
      <Text style={{ color: palette.text, fontSize: 12, fontWeight: "600" }}>
        {label}
      </Text>
    </View>
  );
};
