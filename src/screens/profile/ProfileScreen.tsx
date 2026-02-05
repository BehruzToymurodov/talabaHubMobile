import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from "../../app/ThemeProvider";
import { useSessionStore } from "../../store/sessionStore";
import { saved, redemptions, verification } from "../../api";
import { Button } from "../../components/ui/Button";
import { Toggle } from "../../components/ui/Toggle";
import { useLanguage } from "../../app/I18nProvider";
import { VerificationStatusPill } from "../../components/verification/VerificationStatusPill";
import { useTranslation } from "react-i18next";

export const ProfileScreen: React.FC = () => {
  const { theme, toggleMode, mode } = useTheme();
  const { user, logout } = useSessionStore();
  const { language, setLanguage, supportedLanguages } = useLanguage();
  const { t } = useTranslation();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const { data: savedIds = [] } = useQuery({
    queryKey: ["saved", user?.id],
    queryFn: () => saved.listSaved(user!.id),
    enabled: !!user,
  });

  const { data: redemptionList = [] } = useQuery({
    queryKey: ["redemptions", user?.id],
    queryFn: () => redemptions.listRedemptions(user!.id),
    enabled: !!user,
  });

  const { data: verificationRequest } = useQuery({
    queryKey: ["verification", user?.id],
    queryFn: () => verification.getVerification(user!.id),
    enabled: !!user,
  });

  const status = verificationRequest?.status ?? "not_started";

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("profileTitle")}</Text>
      <Text style={{ color: theme.colors.textMuted, marginTop: 4 }}>{user?.email}</Text>

      <View style={{ marginTop: theme.spacing.lg, gap: theme.spacing.md }}>
        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Verification status</Text>
          <View style={{ marginTop: theme.spacing.md }}>
            <VerificationStatusPill status={status} />
          </View>
        </View>

        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
            gap: 8,
          }}
        >
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{t("profileSaved")}</Text>
          <Text style={{ color: theme.colors.textMuted }}>{savedIds.length} saved</Text>
        </View>

        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
            gap: 10,
          }}
        >
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{t("profileHistory")}</Text>
          {redemptionList.length === 0 ? (
            <Text style={{ color: theme.colors.textMuted }}>No redemptions yet.</Text>
          ) : (
            redemptionList.map((item) => (
              <Text key={item.id} style={{ color: theme.colors.textMuted }}>
                {item.code} • {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            ))
          )}
        </View>

        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
            gap: theme.spacing.md,
          }}
        >
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{t("settingsTitle")}</Text>

          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: theme.colors.text }}>{t("settingsTheme")}</Text>
            <Toggle value={mode === "dark"} onChange={toggleMode} />
          </View>

          <View style={{ gap: 8 }}>
            <Text style={{ color: theme.colors.text }}>{t("settingsLanguage")}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {supportedLanguages.map((lng) => {
                const active = language === lng;
                return (
                  <Text
                    key={lng}
                    onPress={() => setLanguage(lng)}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: theme.radius.md,
                      borderWidth: 1,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                      backgroundColor: active ? theme.colors.primarySoft : "transparent",
                      color: theme.colors.text,
                    }}
                  >
                    {lng.toUpperCase()}
                  </Text>
                );
              })}
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: theme.colors.text }}>{t("settingsNotifications")}</Text>
            <Toggle value={notificationsEnabled} onChange={setNotificationsEnabled} />
          </View>
        </View>

        <Button label={t("actionLogout")} variant="outline" onPress={logout} />
      </View>
    </ScrollView>
  );
};
