import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Button } from "../ui/Button";

export const OnboardingCard: React.FC<{
  title: string;
  description: string;
  cta: string;
  onPress: () => void;
  recommended?: boolean;
}> = ({ title, description, cta, onPress, recommended }) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: theme.spacing.sm,
      }}
    >
      {recommended ? (
        <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>Recommended</Text>
      ) : null}
      <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{title}</Text>
      <Text style={{ color: theme.colors.textMuted }}>{description}</Text>
      <Button label={cta} onPress={onPress} />
    </View>
  );
};
