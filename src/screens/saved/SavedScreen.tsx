import React, { useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { discounts, brands, saved } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { useSessionStore } from "../../store/sessionStore";
import { useTranslation } from "react-i18next";
import { DiscountCard } from "../../components/discounts/DiscountCard";

export const SavedScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useSessionStore();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: discountList = [] } = useQuery({
    queryKey: ["discounts"],
    queryFn: discounts.listDiscounts,
  });

  const { data: brandList = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: brands.listBrands,
  });

  const { data: savedIds = [] } = useQuery({
    queryKey: ["saved", user?.id],
    queryFn: () => saved.listSaved(user!.id),
    enabled: !!user,
  });

  const brandMap = useMemo(
    () => brandList.reduce<Record<string, any>>((acc, brand) => ((acc[brand.id] = brand), acc), {}),
    [brandList]
  );

  const savedDeals = discountList.filter((item) => savedIds.includes(item.id));

  const handleToggle = async (id: string) => {
    if (!user) return;
    await saved.toggleSaved(user.id, id);
    queryClient.invalidateQueries({ queryKey: ["saved", user.id] });
  };

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={{ padding: theme.spacing.lg }}
      data={savedDeals}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={{ marginBottom: theme.spacing.md }}>
          <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("savedTitle")}</Text>
          <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
            Keep your best offers ready to redeem.
          </Text>
        </View>
      }
      renderItem={({ item }) => {
        const brand = brandMap[item.brandId];
        if (!brand) return null;
        return (
          <DiscountCard
            discount={item}
            brand={brand}
            saved
            onToggleSave={() => handleToggle(item.id)}
          />
        );
      }}
      ListEmptyComponent={
        <View style={{ paddingTop: theme.spacing.xl }}>
          <Text style={{ color: theme.colors.textMuted }}>No saved deals yet.</Text>
        </View>
      }
    />
  );
};
