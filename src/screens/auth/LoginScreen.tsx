import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "../../app/ThemeProvider";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useSessionStore } from "../../store/sessionStore";
import { useNavigation } from "@react-navigation/native";
import { WhyVerificationModal } from "./WhyVerificationModal";
import { useTranslation } from "react-i18next";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password is too short"),
});

type FormData = z.infer<typeof schema>;

export const LoginScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { login, loading, error } = useSessionStore();
  const { t } = useTranslation();
  const [showWhy, setShowWhy] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormData) => {
    const ok = await login(values.email, values.password);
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
        <Text style={[theme.typography.title, { color: theme.colors.text }]}>Welcome back</Text>
        <Text style={{ color: theme.colors.textMuted, marginTop: 8 }}>
          Log in to unlock student-only deals across Uzbekistan.
        </Text>

        <View style={{ marginTop: theme.spacing.xl, gap: theme.spacing.md }}>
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
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Password"
                placeholder="••••••••"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
              />
            )}
          />
          {error ? <Text style={{ color: theme.colors.danger }}>{error}</Text> : null}
          <Button label={t("actionLogin")} onPress={handleSubmit(onSubmit)} loading={loading} />
        </View>

        <View style={{ marginTop: theme.spacing.lg, gap: 8 }}>
          <Pressable onPress={() => setShowWhy(true)}>
            <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>
              Why verification?
            </Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate("Register" as never)}>
            <Text style={{ color: theme.colors.textMuted }}>
              New here? <Text style={{ color: theme.colors.primary }}>{t("actionRegister")}</Text>
            </Text>
          </Pressable>
        </View>

        <View style={{ marginTop: theme.spacing.lg }}>
          <Text style={{ color: theme.colors.textMuted, fontSize: 12 }}>
            Demo student: student@example.com / Student123!
          </Text>
          <Text style={{ color: theme.colors.textMuted, fontSize: 12 }}>
            Demo admin: admin@example.com / Admin123!
          </Text>
        </View>
      </View>

      <WhyVerificationModal visible={showWhy} onClose={() => setShowWhy(false)} />
    </KeyboardAvoidingView>
  );
};
