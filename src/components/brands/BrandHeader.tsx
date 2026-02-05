import React from "react";
import { Text, View } from "react-native";
import { Brand } from "../../types";
import { BrandAvatar } from "../ui/Avatar";
import { useTheme } from "../../app/ThemeProvider";

export const BrandHeader: React.FC<{ brand: Brand }> = ({ brand }) => {
  const { theme } = useTheme();
  return (
    <View style={{ flexDirection: "row", gap: theme.spacing.md, alignItems: "center" }}>
      <BrandAvatar brandId={brand.id} name={brand.name} size={70} />
      <View style={{ flex: 1 }}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>{brand.name}</Text>
        <Text style={{ color: theme.colors.textMuted, marginTop: 4 }}>{brand.description}</Text>
      </View>
    </View>
  );
};
