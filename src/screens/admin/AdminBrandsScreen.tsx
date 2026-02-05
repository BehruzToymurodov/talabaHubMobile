import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { admin, brands } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { BrandAvatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

export const AdminBrandsScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: brandList = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: brands.listBrands,
  });

  const handleDelete = async (id: string) => {
    await admin.deleteBrand(id);
    queryClient.invalidateQueries({ queryKey: ["brands"] });
    queryClient.invalidateQueries({ queryKey: ["discounts"] });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("adminBrandsTitle")}</Text>
        <Button label="Create" onPress={() => navigation.navigate("AdminBrandForm" as never)} />
      </View>

      <FlatList
        data={brandList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: theme.spacing.md, gap: theme.spacing.md }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: theme.colors.card,
              borderRadius: theme.radius.lg,
              padding: theme.spacing.md,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <View style={{ flexDirection: "row", gap: theme.spacing.md, alignItems: "center" }}>
              <BrandAvatar brandId={item.id} name={item.name} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.colors.text, fontWeight: "600" }}>{item.name}</Text>
                <Text style={{ color: theme.colors.textMuted }}>{item.city}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 12, marginTop: theme.spacing.md }}>
              <Button
                label="Edit"
                variant="outline"
                onPress={() => navigation.navigate("AdminBrandForm" as never, { id: item.id } as never)}
              />
              <Pressable onPress={() => handleDelete(item.id)} style={{ justifyContent: "center" }}>
                <Text style={{ color: theme.colors.danger, fontWeight: "600" }}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
};
