import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { VerificationStatus } from "../../types";

export const VerificationStatusPill: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  const { theme } = useTheme();

  const labels: Record<VerificationStatus, string> = {
    not_started: "Not started",
    pending: "Pending",
    verified: "Verified",
    rejected: "Rejected",
  };

  const tones: Record<VerificationStatus, { bg: string; text: string }> = {
    not_started: { bg: theme.colors.border, text: theme.colors.textMuted },
    pending: { bg: "rgba(243,162,51,0.2)", text: theme.colors.warning },
    verified: { bg: "rgba(33,164,100,0.2)", text: theme.colors.success },
    rejected: { bg: "rgba(229,72,77,0.2)", text: theme.colors.danger },
  };

  const palette = tones[status];

  return (
    <View
      style={{
        backgroundColor: palette.bg,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
      }}
    >
      <Text style={{ color: palette.text, fontWeight: "600", fontSize: 12 }}>{labels[status]}</Text>
    </View>
  );
};
