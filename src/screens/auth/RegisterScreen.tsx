import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "../../app/ThemeProvider";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useSessionStore } from "../../store/sessionStore";
import { cities } from "../../data/seed";
import { useNavigation } from "@react-navigation/native";
import { WhyVerificationModal } from "./WhyVerificationModal";
import { useTranslation } from "react-i18next";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  city: z.enum(cities),
  password: z.string().min(6, "Password is too short"),
});

type FormData = z.infer<typeof schema>;

export const RegisterScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { register, loading, error } = useSessionStore();
  const { t } = useTranslation();
  const [showWhy, setShowWhy] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", city: "Tashkent", password: "" },
  });

  const selectedCity = watch("city");

  const onSubmit = async (values: FormData) => {
    const ok = await register(values);
    if (ok) {
      navigation.reset({ index: 0, routes: [{ name: "App" as never }] });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: theme.colors.background }}
    >
      <View style={{ flex: 1, padding: theme.spacing.xl, justifyContent: "center" }}>
        <Text style={[theme.typography.title, { color: theme.colors.text }]}>Create account</Text>
        <Text style={{ color: theme.colors.textMuted, marginTop: 8 }}>
          Set up your profile to access verified discounts.
        </Text>

        <View style={{ marginTop: theme.spacing.xl, gap: theme.spacing.md }}>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Full name"
                placeholder="Your name"
                value={value}
                onChangeText={onChange}
                error={errors.name?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Email"
                placeholder="you@example.com"
                autoCapitalize="none"
                keyboardType="email-address"
                value={value}
                onChangeText={onChange}
                error={errors.email?.message}
              />
            )}
          />
          <View style={{ gap: theme.spacing.sm }}>
            <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>City</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {cities.map((city) => {
                const active = selectedCity === city;
                return (
                  <Pressable
                    key={city}
                    onPress={() => setValue("city", city)}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: theme.radius.md,
                      borderWidth: 1,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                      backgroundColor: active ? theme.colors.primarySoft : "transparent",
                    }}
                  >
                    <Text style={{ color: theme.colors.text }}>{city}</Text>
                  </Pressable>
                );
              })}
            </View>
            {errors.city?.message ? (
              <Text style={{ color: theme.colors.danger }}>{errors.city?.message}</Text>
            ) : null}
          </View>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Password"
                placeholder="Create a password"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
              />
            )}
          />
          {error ? <Text style={{ color: theme.colors.danger }}>{error}</Text> : null}
          <Button label={t("actionRegister")} onPress={handleSubmit(onSubmit)} loading={loading} />
        </View>

        <View style={{ marginTop: theme.spacing.lg, gap: 8 }}>
          <Pressable onPress={() => setShowWhy(true)}>
            <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>
              Why verification?
            </Text>
          </Pressable>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={{ color: theme.colors.textMuted }}>
              Already have an account? <Text style={{ color: theme.colors.primary }}>{t("actionLogin")}</Text>
            </Text>
          </Pressable>
        </View>
      </View>

      <WhyVerificationModal visible={showWhy} onClose={() => setShowWhy(false)} />
    </KeyboardAvoidingView>
  );
};
