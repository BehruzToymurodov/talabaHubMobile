import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AdminStackParamList } from "./types";
import { AdminOverviewScreen } from "../screens/admin/AdminOverviewScreen";
import { AdminVerificationsScreen } from "../screens/admin/AdminVerificationsScreen";
import { AdminDiscountsScreen } from "../screens/admin/AdminDiscountsScreen";
import { AdminDiscountFormScreen } from "../screens/admin/AdminDiscountFormScreen";
import { AdminBrandsScreen } from "../screens/admin/AdminBrandsScreen";
import { AdminBrandFormScreen } from "../screens/admin/AdminBrandFormScreen";

const Stack = createNativeStackNavigator<AdminStackParamList>();

export const AdminStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="AdminOverview" component={AdminOverviewScreen} options={{ title: "Overview" }} />
    <Stack.Screen name="AdminVerifications" component={AdminVerificationsScreen} options={{ title: "Verifications" }} />
    <Stack.Screen name="AdminDiscounts" component={AdminDiscountsScreen} options={{ title: "Discounts" }} />
    <Stack.Screen name="AdminDiscountForm" component={AdminDiscountFormScreen} options={{ title: "Discount" }} />
    <Stack.Screen name="AdminBrands" component={AdminBrandsScreen} options={{ title: "Brands" }} />
    <Stack.Screen name="AdminBrandForm" component={AdminBrandFormScreen} options={{ title: "Brand" }} />
  </Stack.Navigator>
);
