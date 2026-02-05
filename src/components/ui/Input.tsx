import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export const Input: React.FC<InputProps> = ({ label, error, style, ...props }) => {
  const { theme } = useTheme();

  return (
    <View style={{ gap: theme.spacing.xs }}>
      {label ? (
        <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>{label}</Text>
      ) : null}
      <TextInput
        placeholderTextColor={theme.colors.textMuted}
        style={[
          {
            borderWidth: 1,
            borderColor: error ? theme.colors.danger : theme.colors.border,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            color: theme.colors.text,
            backgroundColor: theme.colors.surface,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <Text style={{ color: theme.colors.danger, fontSize: 12 }}>{error}</Text>
      ) : null}
    </View>
  );
};
