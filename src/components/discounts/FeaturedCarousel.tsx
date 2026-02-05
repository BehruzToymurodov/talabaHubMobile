import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Discount, Brand } from "../../types";
import { BrandAvatar } from "../ui/Avatar";

export const FeaturedCarousel: React.FC<{
  items: Discount[];
  brands: Record<string, Brand>;
  onPress: (discountId: string) => void;
}> = ({ items, brands, onPress }) => {
  const { theme } = useTheme();

  return (
    <FlatList
      data={items}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: theme.spacing.md }}
      renderItem={({ item }) => {
        const brand = brands[item.brandId];
        if (!brand) return null;
        return (
          <Pressable
            onPress={() => onPress(item.id)}
            style={({ pressed }) => [
              {
                width: 220,
                padding: theme.spacing.md,
                borderRadius: theme.radius.lg,
                backgroundColor: theme.colors.card,
                borderWidth: 1,
                borderColor: theme.colors.border,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <BrandAvatar brandId={brand.id} name={brand.name} size={50} />
            <Text
              style={{ marginTop: theme.spacing.sm, color: theme.colors.text, fontWeight: "700" }}
              numberOfLines={2}
            >
              {item.title}
            </Text>
            <Text style={{ color: theme.colors.textMuted, marginTop: 6 }} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={{ marginTop: theme.spacing.md }}>
              <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>
                {item.percentage}% off
              </Text>
            </View>
          </Pressable>
        );
      }}
    />
  );
};
