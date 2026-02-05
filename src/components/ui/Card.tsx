import React from "react";
import { Pressable, View, ViewStyle } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

type CardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
};

export const Card: React.FC<CardProps> = ({ children, style, onPress }) => {
  const { theme } = useTheme();

  const baseStyle: ViewStyle = {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.shadow.card.shadowColor,
    shadowOffset: theme.shadow.card.shadowOffset,
    shadowOpacity: theme.shadow.card.shadowOpacity,
    shadowRadius: theme.shadow.card.shadowRadius,
    elevation: theme.shadow.card.elevation,
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          baseStyle,
          { transform: [{ scale: pressed ? 0.98 : 1 }] },
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[baseStyle, style]}>{children}</View>;
};
