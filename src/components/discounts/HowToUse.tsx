import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

export const HowToUse: React.FC<{ steps: string[] }> = ({ steps }) => {
  const { theme } = useTheme();

  return (
    <View style={{ gap: theme.spacing.sm }}>
      {steps.map((step, index) => (
        <View key={`${step}-${index}`} style={{ flexDirection: "row", gap: theme.spacing.sm }}>
          <View
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: theme.colors.primarySoft,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>{index + 1}</Text>
          </View>
          <Text style={{ color: theme.colors.text, flex: 1 }}>{step}</Text>
        </View>
      ))}
    </View>
  );
};
