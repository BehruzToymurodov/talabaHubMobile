import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

export const VerificationStepIndicator: React.FC<{ step: number; total: number }> = ({
  step,
  total,
}) => {
  const { theme } = useTheme();

  return (
    <View style={{ flexDirection: "row", gap: 6, marginBottom: theme.spacing.md }}>
      {Array.from({ length: total }).map((_, index) => {
        const active = index + 1 <= step;
        return (
          <View
            key={`step-${index}`}
            style={{
              flex: 1,
              height: 6,
              borderRadius: 999,
              backgroundColor: active ? theme.colors.primary : theme.colors.border,
            }}
          />
        );
      })}
      <Text style={{ color: theme.colors.textMuted, marginLeft: 8 }}>{`${step}/${total}`}</Text>
    </View>
  );
};
