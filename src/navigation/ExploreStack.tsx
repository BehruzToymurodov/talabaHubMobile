import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ExploreStackParamList } from "./types";
import { ExploreScreen } from "../screens/explore/ExploreScreen";
import { DiscountDetailScreen } from "../screens/discounts/DiscountDetailScreen";
import { BrandDetailScreen } from "../screens/brands/BrandDetailScreen";
import { VerificationWizardScreen } from "../screens/verification/VerificationWizardScreen";
import { FiltersModalScreen } from "../screens/explore/FiltersModalScreen";

const Stack = createNativeStackNavigator<ExploreStackParamList>();

export const ExploreStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Explore" component={ExploreScreen} options={{ headerShown: false }} />
    <Stack.Screen name="DiscountDetail" component={DiscountDetailScreen} options={{ title: "Deal" }} />
    <Stack.Screen name="BrandDetail" component={BrandDetailScreen} options={{ title: "Brand" }} />
    <Stack.Screen name="VerificationWizard" component={VerificationWizardScreen} options={{ title: "Verify" }} />
    <Stack.Screen
      name="FiltersModal"
      component={FiltersModalScreen}
      options={{ presentation: "modal", headerShown: false }}
    />
  </Stack.Navigator>
);
