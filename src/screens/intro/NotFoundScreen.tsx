import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Button } from "../../components/ui/Button";
import { useNavigation } from "@react-navigation/native";

export const NotFoundScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: "center",
        justifyContent: "center",
        padding: theme.spacing.lg,
      }}
    >
      <Text style={[theme.typography.h2, { color: theme.colors.text }]}>Page not found</Text>
      <Text style={{ color: theme.colors.textMuted, marginTop: 8, textAlign: "center" }}>
        Let’s get you back to the main experience.
      </Text>
      <View style={{ marginTop: theme.spacing.lg, width: "100%" }}>
        <Button label="Go to Explore" onPress={() => navigation.reset?.({ index: 0, routes: [{ name: "App" as never }] })} />
      </View>
    </View>
  );
};
