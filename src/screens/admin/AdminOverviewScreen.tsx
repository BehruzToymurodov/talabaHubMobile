import React from "react";
import { View, Text } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { admin, brands, discounts } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { Card } from "../../components/ui/Card";
import { useTranslation } from "react-i18next";

export const AdminOverviewScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { data: verificationList = [] } = useQuery({
    queryKey: ["admin", "verifications"],
    queryFn: admin.listVerifications,
  });

  const { data: brandList = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: brands.listBrands,
  });

  const { data: discountList = [] } = useQuery({
    queryKey: ["discounts"],
    queryFn: discounts.listDiscounts,
  });

  const pending = verificationList.filter((v) => v.status === "pending").length;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg, gap: theme.spacing.md }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("adminOverviewTitle")}</Text>
      <View style={{ gap: theme.spacing.md }}>
        <Card>
          <Text style={{ color: theme.colors.textMuted }}>Pending verifications</Text>
          <Text style={[theme.typography.h2, { color: theme.colors.text, marginTop: 6 }]}>{pending}</Text>
        </Card>
        <Card>
          <Text style={{ color: theme.colors.textMuted }}>Brands</Text>
          <Text style={[theme.typography.h2, { color: theme.colors.text, marginTop: 6 }]}>{brandList.length}</Text>
        </Card>
        <Card>
          <Text style={{ color: theme.colors.textMuted }}>Discounts</Text>
          <Text style={[theme.typography.h2, { color: theme.colors.text, marginTop: 6 }]}>{discountList.length}</Text>
        </Card>
      </View>
    </View>
  );
};
