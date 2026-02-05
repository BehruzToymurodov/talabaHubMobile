import React from "react";
import { View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { brands } from "../../api";
import { FiltersSheet } from "./FiltersSheet";
import { useTheme } from "../../app/ThemeProvider";
import { useNavigation } from "@react-navigation/native";

export const FiltersModalScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { data: brandList = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: brands.listBrands,
  });

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <FiltersSheet brands={brandList} isOpen onClose={() => navigation.goBack()} />
    </View>
  );
};
