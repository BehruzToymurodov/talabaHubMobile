import React from "react";
import { ActivityIndicator, Pressable, Text, ViewStyle } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  style?: ViewStyle;
};

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled,
  loading,
  variant = "primary",
  size = "md",
  style,
}) => {
  const { theme } = useTheme();

  const sizes = {
    sm: { paddingVertical: 8, paddingHorizontal: 14, fontSize: 13 },
    md: { paddingVertical: 12, paddingHorizontal: 18, fontSize: 15 },
    lg: { paddingVertical: 14, paddingHorizontal: 22, fontSize: 16 },
  };

  const colors = {
    primary: {
      backgroundColor: theme.colors.primary,
      text: "#FFFFFF",
      borderColor: theme.colors.primary,
    },
    secondary: {
      backgroundColor: theme.colors.primarySoft,
      text: theme.colors.primary,
      borderColor: theme.colors.primarySoft,
    },
    outline: {
      backgroundColor: "transparent",
      text: theme.colors.text,
      borderColor: theme.colors.border,
    },
    ghost: {
      backgroundColor: "transparent",
      text: theme.colors.text,
      borderColor: "transparent",
    },
  };

  const config = sizes[size];
  const palette = colors[variant];

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: palette.backgroundColor,
          paddingVertical: config.paddingVertical,
          paddingHorizontal: config.paddingHorizontal,
          borderRadius: theme.radius.md,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: variant === "outline" ? 1 : 0,
          borderColor: palette.borderColor,
          opacity: disabled ? 0.6 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <Text style={{ color: palette.text, fontSize: config.fontSize, fontWeight: "600" }}>
          {label}
        </Text>
      )}
    </Pressable>
  );
};
