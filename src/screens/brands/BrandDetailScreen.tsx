import React from "react";
import { FlatList, Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { brands, discounts, saved } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { BrandHeader } from "../../components/brands/BrandHeader";
import { DiscountCard } from "../../components/discounts/DiscountCard";
import { useSessionStore } from "../../store/sessionStore";
import { useQueryClient } from "@tanstack/react-query";

export const BrandDetailScreen: React.FC = () => {
  const { theme } = useTheme();
  const route = useRoute<any>();
  const { id } = route.params || {};
  const { user } = useSessionStore();
  const queryClient = useQueryClient();

  const { data: brand } = useQuery({
    queryKey: ["brand", id],
    queryFn: () => brands.getBrandById(id),
  });

  const { data: discountList = [] } = useQuery({
    queryKey: ["discounts"],
    queryFn: discounts.listDiscounts,
  });

  const { data: savedIds = [] } = useQuery({
    queryKey: ["saved", user?.id],
    queryFn: () => saved.listSaved(user!.id),
    enabled: !!user,
  });

  if (!brand) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg }}>
        <Text style={{ color: theme.colors.textMuted }}>Loading brand...</Text>
      </View>
    );
  }

  const brandDiscounts = discountList.filter((item) => item.brandId === brand.id);

  const handleToggle = async (discountId: string) => {
    if (!user) return;
    await saved.toggleSaved(user.id, discountId);
    queryClient.invalidateQueries({ queryKey: ["saved", user.id] });
  };

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      data={brandDiscounts}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={{ padding: theme.spacing.lg }}>
          <BrandHeader brand={brand} />
          <Text style={{ color: theme.colors.textMuted, marginTop: theme.spacing.md }}>
            Deals from this partner
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={{ paddingHorizontal: theme.spacing.lg }}>
          <DiscountCard
            discount={item}
            brand={brand}
            saved={savedIds.includes(item.id)}
            onToggleSave={() => handleToggle(item.id)}
          />
        </View>
      )}
    />
  );
};
