import React, { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useTheme } from "../../app/ThemeProvider";
import { useFiltersStore } from "../../store/filtersStore";
import { categories, cities } from "../../data/seed";
import { Brand, DiscountType } from "../../types";
import { Button } from "../../components/ui/Button";

export const FiltersSheet: React.FC<{
  brands: Brand[];
  isOpen: boolean;
  onClose: () => void;
}> = ({ brands, isOpen, onClose }) => {
  const { theme } = useTheme();
  const snapPoints = useMemo(() => ["30%", "75%"], []);
  const { filters, setFilters, resetFilters } = useFiltersStore();

  const types: DiscountType[] = ["online", "in_store"];
  const sortOptions: { key: typeof filters.sort; label: string }[] = [
    { key: "trending", label: "Trending" },
    { key: "newest", label: "Newest" },
    { key: "expiring", label: "Expiring soon" },
  ];

  return (
    <BottomSheet
      index={isOpen ? 1 : -1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={{ backgroundColor: theme.colors.card }}
      handleIndicatorStyle={{ backgroundColor: theme.colors.border }}
    >
      <BottomSheetScrollView contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.lg }}>
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Filters</Text>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>Type</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {types.map((type) => {
              const active = filters.type === type;
              return (
                <Pressable
                  key={type}
                  onPress={() => setFilters({ type: active ? undefined : type })}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: theme.radius.md,
                    borderWidth: 1,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  }}
                >
                  <Text style={{ color: theme.colors.text }}>{type === "online" ? "Online" : "In-store"}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>Category</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {categories.map((category) => {
              const active = filters.category === category;
              return (
                <Pressable
                  key={category}
                  onPress={() => setFilters({ category: active ? undefined : category })}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: theme.radius.md,
                    borderWidth: 1,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  }}
                >
                  <Text style={{ color: theme.colors.text }}>{category}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>City</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {cities.map((city) => {
              const active = filters.city === city;
              return (
                <Pressable
                  key={city}
                  onPress={() => setFilters({ city: active ? undefined : city })}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: theme.radius.md,
                    borderWidth: 1,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  }}
                >
                  <Text style={{ color: theme.colors.text }}>{city}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>Brand</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {brands.map((brand) => {
              const active = filters.brandId === brand.id;
              return (
                <Pressable
                  key={brand.id}
                  onPress={() => setFilters({ brandId: active ? undefined : brand.id })}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: theme.radius.md,
                    borderWidth: 1,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  }}
                >
                  <Text style={{ color: theme.colors.text }}>{brand.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>Expiring soon</Text>
          <Pressable
            onPress={() => setFilters({ expiringSoon: !filters.expiringSoon })}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: theme.radius.md,
              borderWidth: 1,
              borderColor: filters.expiringSoon ? theme.colors.primary : theme.colors.border,
              backgroundColor: filters.expiringSoon ? theme.colors.primarySoft : "transparent",
              alignSelf: "flex-start",
            }}
          >
            <Text style={{ color: theme.colors.text }}>{filters.expiringSoon ? "On" : "Off"}</Text>
          </Pressable>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textMuted }}>Sort by</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {sortOptions.map((option) => {
              const active = filters.sort === option.key;
              return (
                <Pressable
                  key={option.key}
                  onPress={() => setFilters({ sort: option.key })}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: theme.radius.md,
                    borderWidth: 1,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : "transparent",
                  }}
                >
                  <Text style={{ color: theme.colors.text }}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 12 }}>
          <Button label="Clear" variant="outline" onPress={resetFilters} />
          <Button label="Apply" onPress={onClose} />
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
};
