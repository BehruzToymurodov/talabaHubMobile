import React from "react";
import { Pressable, Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { Discount, Brand } from "../../types";
import { BrandAvatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";

export const DiscountCard: React.FC<{
  discount: Discount;
  brand: Brand;
  onPress?: () => void;
  onToggleSave?: () => void;
  saved?: boolean;
}> = ({ discount, brand, onPress, onToggleSave, saved }) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.md,
          borderWidth: 1,
          borderColor: theme.colors.border,
          marginBottom: theme.spacing.md,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
        <BrandAvatar brandId={brand.id} name={brand.name} size={56} />
        <View style={{ flex: 1 }}>
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
            {discount.title}
          </Text>
          <Text style={{ color: theme.colors.textMuted, marginTop: 4 }} numberOfLines={2}>
            {discount.description}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 }}>
            <Badge label={`${discount.percentage}%`} tone="primary" />
            <Badge label={discount.type === "online" ? "Online" : "In-store"} tone="neutral" />
          </View>
          <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginTop: 6 }}>
            Expires {new Date(discount.expiry).toLocaleDateString()}
          </Text>
        </View>
        {onToggleSave ? (
          <Pressable
            onPress={onToggleSave}
            style={{
              alignSelf: "flex-start",
              paddingHorizontal: 8,
              paddingVertical: 6,
              borderRadius: 10,
              backgroundColor: saved ? theme.colors.primarySoft : theme.colors.background,
            }}
          >
            <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>{saved ? "Saved" : "Save"}</Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
};
