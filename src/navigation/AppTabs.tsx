import React, { useEffect, useMemo } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ExploreStack } from "./ExploreStack";
import { SavedScreen } from "../screens/saved/SavedScreen";
import { PassScreen } from "../screens/pass/PassScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { AdminStack } from "./AdminStack";
import { useSessionStore } from "../store/sessionStore";
import { useTheme } from "../app/ThemeProvider";
import { useTranslation } from "react-i18next";
import { OnboardingModal } from "../screens/onboarding/OnboardingModal";
import { ToastHost } from "../components/ui/Toast";
import { useNavigation } from "@react-navigation/native";

const Tab = createBottomTabNavigator();

export const AppTabs = () => {
  const { user } = useSessionStore();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();

  const tabBarStyle = useMemo(
    () => ({
      backgroundColor: theme.colors.card,
      borderTopColor: theme.colors.border,
      height: 62,
      paddingBottom: 8,
      paddingTop: 6,
    }),
    [theme]
  );

  useEffect(() => {
    if (!user) {
      navigation.reset({ index: 0, routes: [{ name: "Auth" as never }] });
    }
  }, [user, navigation]);

  return (
    <>
      <OnboardingModal />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textMuted,
        }}
      >
        <Tab.Screen
          name="ExploreTab"
          component={ExploreStack}
          options={{ title: t("navExplore") }}
        />
        <Tab.Screen
          name="Saved"
          component={SavedScreen}
          options={{ title: t("navSaved") }}
        />
        <Tab.Screen
          name="Pass"
          component={PassScreen}
          options={{ title: t("navPass") }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: t("navProfile") }}
        />
        {user?.role === "admin" ? (
          <Tab.Screen
            name="Admin"
            component={AdminStack}
            options={{ title: t("navAdmin") }}
          />
        ) : null}
      </Tab.Navigator>
      <ToastHost />
    </>
  );
};
