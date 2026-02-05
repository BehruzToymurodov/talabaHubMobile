import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Brand } from "../../types";
import { BrandAvatar } from "../ui/Avatar";

export const PartnersRow: React.FC<{ brands: Brand[]; onPress: (id: string) => void }> = ({
  brands,
  onPress,
}) => {
  const { theme } = useTheme();
  return (
    <FlatList
      data={brands}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: theme.spacing.md }}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => onPress(item.id)}
          style={({ pressed }) => [
            {
              alignItems: "center",
              width: 90,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            },
          ]}
        >
          <BrandAvatar brandId={item.id} name={item.name} size={56} />
          <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginTop: 6 }} numberOfLines={1}>
            {item.name}
          </Text>
        </Pressable>
      )}
    />
  );
};
