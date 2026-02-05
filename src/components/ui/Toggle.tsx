import React from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";

export const Toggle: React.FC<{ value: boolean; onChange: (value: boolean) => void }> = ({
  value,
  onChange,
}) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={{
        width: 52,
        height: 30,
        borderRadius: 999,
        backgroundColor: value ? theme.colors.primary : theme.colors.border,
        padding: 4,
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 999,
          backgroundColor: "white",
          marginLeft: value ? 22 : 0,
        }}
      />
    </Pressable>
  );
};
