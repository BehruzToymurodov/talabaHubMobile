import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import QRCode from "react-native-qrcode-svg";
import { useTheme } from "../../app/ThemeProvider";
import { useSessionStore } from "../../store/sessionStore";
import { verification } from "../../api";
import { Button } from "../../components/ui/Button";
import { VerificationStatusPill } from "../../components/verification/VerificationStatusPill";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

export const PassScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useSessionStore();
  const navigation = useNavigation();
  const { t } = useTranslation();

  const { data: verificationRequest } = useQuery({
    queryKey: ["verification", user?.id],
    queryFn: () => verification.getVerification(user!.id),
    enabled: !!user,
  });

  const status = verificationRequest?.status ?? "not_started";
  const verified = status === "verified";

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("passTitle")}</Text>
      <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
        {verified ? t("passSubtitleVerified") : t("passSubtitleUnverified")}
      </Text>

      <View style={{ marginTop: theme.spacing.lg, alignSelf: "flex-start" }}>
        <VerificationStatusPill status={status} />
      </View>

      <View
        style={{
          marginTop: theme.spacing.lg,
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.lg,
          borderWidth: 1,
          borderColor: theme.colors.border,
          alignItems: "center",
          gap: theme.spacing.md,
        }}
      >
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{user?.name}</Text>
        {verified ? (
          <View style={{ alignItems: "center", gap: 8 }}>
            <QRCode value={`talabahub-pass-${user?.id}`} size={180} />
            <Text style={{ color: theme.colors.textMuted }}>Valid student pass</Text>
          </View>
        ) : (
          <Button
            label="Start verification"
            onPress={() => navigation.navigate("ExploreTab" as never, { screen: "VerificationWizard" } as never)}
          />
        )}
      </View>
    </ScrollView>
  );
};
