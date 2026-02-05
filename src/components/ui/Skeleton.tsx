import React from "react";
import { ViewStyle } from "react-native";
import { MotiView } from "moti";
import { useTheme } from "../../app/ThemeProvider";

export const Skeleton: React.FC<{ height?: number; width?: number | string; style?: ViewStyle }> = ({
  height = 14,
  width = "100%",
  style,
}) => {
  const { theme } = useTheme();

  return (
    <MotiView
      from={{ opacity: 0.4 }}
      animate={{ opacity: 1 }}
      transition={{ loop: true, type: "timing", duration: 900 }}
      style={[
        {
          height,
          width,
          backgroundColor: theme.colors.primarySoft,
          borderRadius: theme.radius.sm,
        },
        style,
      ]}
    />
  );
};
