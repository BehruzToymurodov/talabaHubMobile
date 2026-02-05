import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Modal } from "../../components/ui/Modal";
import { OnboardingCard } from "../../components/onboarding/OnboardingCard";
import { useTheme } from "../../app/ThemeProvider";
import { useSessionStore } from "../../store/sessionStore";
import { getOnboardingProgress, markOnboarding } from "../../utils/onboarding";
import { useNavigation } from "@react-navigation/native";

export const OnboardingModal: React.FC = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { user } = useSessionStore();
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const progress = await getOnboardingProgress(user.id);
      if (!progress.seen) {
        setVisible(true);
      }
    })();
  }, [user]);

  const handleClose = async () => {
    if (user) await markOnboarding(user.id, { seen: true });
    setVisible(false);
  };

  const handleExplore = async () => {
    if (user) await markOnboarding(user.id, { explored: true, seen: true });
    setVisible(false);
  };

  const handleVerify = async () => {
    if (user) await markOnboarding(user.id, { seen: true });
    setVisible(false);
    navigation.navigate("ExploreTab" as never, { screen: "VerificationWizard" } as never);
  };

  const handleSave = async () => {
    if (user) await markOnboarding(user.id, { seen: true });
    setVisible(false);
    navigation.navigate("ExploreTab" as never);
  };

  return (
    <Modal visible={visible} title={t("onboardingTitle")} onClose={handleClose}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 520 }}>
        <Text style={{ color: theme.colors.textMuted, marginBottom: theme.spacing.md }}>
          {t("onboardingSubtitle")}
        </Text>
        <View style={{ gap: theme.spacing.md }}>
          <OnboardingCard
            title={t("onboardingVerifyTitle")}
            description={t("onboardingVerifyDesc")}
            cta={t("actionVerify")}
            onPress={handleVerify}
            recommended
          />
          <OnboardingCard
            title={t("onboardingExploreTitle")}
            description={t("onboardingExploreDesc")}
            cta={t("actionExplore")}
            onPress={handleExplore}
          />
          <OnboardingCard
            title={t("onboardingSaveTitle")}
            description={t("onboardingSaveDesc")}
            cta={t("actionSave")}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </Modal>
  );
};
