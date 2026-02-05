import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Button } from "../ui/Button";

export const FinishSetupBanner: React.FC<{
  title: string;
  description: string;
  onPress: () => void;
}> = ({ title, description, onPress }) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        backgroundColor: theme.colors.primarySoft,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
      }}
    >
      <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{title}</Text>
      <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>{description}</Text>
      <View style={{ marginTop: theme.spacing.md, alignSelf: "flex-start" }}>
        <Button label="Finish setup" onPress={onPress} />
      </View>
    </View>
  );
};
