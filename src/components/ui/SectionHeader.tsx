import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

export const SectionHeader: React.FC<{ title: string; subtitle?: string; action?: React.ReactNode }> = ({
  title,
  subtitle,
  action,
}) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: theme.spacing.sm,
      }}
    >
      <View>
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={{ color: theme.colors.textMuted, marginTop: 4 }}>{subtitle}</Text>
        ) : null}
      </View>
      {action}
    </View>
  );
};
