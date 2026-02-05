import React, { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import * as Clipboard from "expo-clipboard";
import { discounts, brands, verification, redemptions, recentlyViewed } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { BrandAvatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { HowToUse } from "../../components/discounts/HowToUse";
import { Modal } from "../../components/ui/Modal";
import { useSessionStore } from "../../store/sessionStore";
import { useToastStore } from "../../store/uiStore";
import { updateRecentlyViewed } from "../../utils/recentlyViewed";
import { useTranslation } from "react-i18next";
import QRCode from "react-native-qrcode-svg";
import { Linking } from "react-native";

export const DiscountDetailScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const route = useRoute<any>();
  const { id } = route.params || {};
  const navigation = useNavigation();
  const { user } = useSessionStore();
  const { showToast } = useToastStore();
  const queryClient = useQueryClient();
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [redeemCode, setRedeemCode] = useState<string | null>(null);

  const { data: discount } = useQuery({
    queryKey: ["discount", id],
    queryFn: () => discounts.getDiscountById(id),
  });

  const { data: brand } = useQuery({
    queryKey: ["brand", discount?.brandId],
    queryFn: () => brands.getBrandById(discount!.brandId),
    enabled: !!discount,
  });

  const { data: verificationRequest } = useQuery({
    queryKey: ["verification", user?.id],
    queryFn: () => verification.getVerification(user!.id),
    enabled: !!user,
  });

  const { data: viewedIds = [] } = useQuery({
    queryKey: ["viewed", user?.id],
    queryFn: () => recentlyViewed.getRecentlyViewed(user!.id),
    enabled: !!user,
  });

  useEffect(() => {
    if (!user || !discount) return;
    const updated = updateRecentlyViewed(viewedIds, discount.id);
    recentlyViewed.setRecentlyViewed(user.id, updated);
    queryClient.invalidateQueries({ queryKey: ["viewed", user.id] });
  }, [discount, user, viewedIds, queryClient]);

  const steps = useMemo(
    () => [
      "Verify your student status once",
      "Tap get code to reveal your discount",
      discount?.type === "online" ? "Use the code at checkout" : "Show the QR code at the store",
    ],
    [discount]
  );

  if (!discount || !brand) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg }}>
        <Text style={{ color: theme.colors.textMuted }}>Loading deal...</Text>
      </View>
    );
  }

  const verified = verificationRequest?.status === "verified";

  const handleGetCode = async () => {
    if (!user) {
      navigation.reset?.({ index: 0, routes: [{ name: "Auth" as never }] });
      return;
    }
    if (!verified) {
      setShowVerifyModal(true);
      return;
    }
    const code = discount.code ?? `TH-${discount.id.slice(-4)}-${Math.floor(Math.random() * 900) + 100}`;
    setRedeemCode(code);
    await Clipboard.setStringAsync(code);
    await redemptions.createRedemption({ userId: user.id, discountId: discount.id, code });
    showToast("Code copied", "success");
    queryClient.invalidateQueries({ queryKey: ["redemptions", user.id] });
  };

  const handleOpenWebsite = async () => {
    if (brand.website) {
      await Linking.openURL(brand.website);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <View style={{ flexDirection: "row", gap: theme.spacing.md, alignItems: "center" }}>
        <BrandAvatar brandId={brand.id} name={brand.name} size={64} />
        <View style={{ flex: 1 }}>
          <Text style={[theme.typography.h2, { color: theme.colors.text }]}>{discount.title}</Text>
          <Text style={{ color: theme.colors.textMuted, marginTop: 4 }}>{brand.name}</Text>
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: 8, marginTop: theme.spacing.md }}>
        <Badge label={`${discount.percentage}% off`} tone="primary" />
        <Badge label={discount.type === "online" ? "Online" : "In-store"} tone="neutral" />
      </View>

      <Text style={{ color: theme.colors.textMuted, marginTop: theme.spacing.md }}>{discount.description}</Text>

      <View style={{ marginTop: theme.spacing.lg }}>
        <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.sm }]}>How to use</Text>
        <HowToUse steps={steps} />
      </View>

      <View style={{ marginTop: theme.spacing.lg, gap: theme.spacing.md }}>
        <Button label={t("actionGetCode")} onPress={handleGetCode} />
        {discount.type === "online" && brand.website ? (
          <Button label={t("actionOpenWebsite")} variant="outline" onPress={handleOpenWebsite} />
        ) : null}
      </View>

      {redeemCode ? (
        <View style={{ marginTop: theme.spacing.xl, gap: theme.spacing.md }}>
          <View
            style={{
              backgroundColor: theme.colors.card,
              padding: theme.spacing.lg,
              borderRadius: theme.radius.lg,
              borderWidth: 1,
              borderColor: theme.colors.border,
              alignItems: "center",
            }}
          >
            <Text style={{ color: theme.colors.textMuted }}>Your code</Text>
            <Text style={[theme.typography.h2, { color: theme.colors.text, marginTop: 6 }]}>{redeemCode}</Text>
          </View>
          {discount.type === "in_store" ? (
            <View style={{ alignItems: "center", paddingVertical: theme.spacing.lg }}>
              <QRCode value={redeemCode} size={180} />
              <Text style={{ color: theme.colors.textMuted, marginTop: 8 }}>Show this QR in-store</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      <Modal visible={showVerifyModal} title="Verify to continue" onClose={() => setShowVerifyModal(false)}>
        <Text style={{ color: theme.colors.textMuted, marginBottom: theme.spacing.md }}>
          Complete student verification to unlock discount codes.
        </Text>
        <Button
          label="Start verification"
          onPress={() => {
            setShowVerifyModal(false);
            navigation.navigate("VerificationWizard" as never);
          }}
        />
        <Pressable onPress={() => setShowVerifyModal(false)} style={{ marginTop: 10 }}>
          <Text style={{ color: theme.colors.textMuted, textAlign: "center" }}>Maybe later</Text>
        </Pressable>
      </Modal>
    </ScrollView>
  );
};
