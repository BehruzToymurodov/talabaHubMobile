import React, { useEffect, useMemo, useState } from "react";
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import ConfettiCannon from "react-native-confetti-cannon";
import { useTheme } from "../../app/ThemeProvider";
import { verification } from "../../api";
import { useSessionStore } from "../../store/sessionStore";
import { universities } from "../../data/seed";
import { Button } from "../../components/ui/Button";
import { VerificationStepIndicator } from "../../components/verification/VerificationStepIndicator";
import { VerificationStatusPill } from "../../components/verification/VerificationStatusPill";
import { markOnboarding, getOnboardingProgress } from "../../utils/onboarding";

export const VerificationWizardScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useSessionStore();
  const queryClient = useQueryClient();

  const { data: request } = useQuery({
    queryKey: ["verification", user?.id],
    queryFn: () => verification.getVerification(user!.id),
    enabled: !!user,
  });

  const [step, setStep] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [studentIdImage, setStudentIdImage] = useState<string | undefined>();
  const [selfieImage, setSelfieImage] = useState<string | undefined>();
  const [faqOpen, setFaqOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!request) return;
    if (request.status === "verified") {
      (async () => {
        const progress = await getOnboardingProgress(request.userId);
        if (!progress.confettiShown) {
          setShowConfetti(true);
          await markOnboarding(request.userId, { verified: true, confettiShown: true });
        }
      })();
    }
  }, [request]);

  const filteredUniversities = useMemo(
    () => universities.filter((name) => name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const status = request?.status ?? "not_started";

  const handlePickImage = async (fromCamera: boolean) => {
    const permission = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.7, allowsEditing: true })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.7, allowsEditing: true });

    if (!result.canceled) {
      return result.assets[0].uri;
    }
    return undefined;
  };

  const handleSubmit = async () => {
    if (!user) return;
    await verification.submitVerification({
      userId: user.id,
      university: selectedUniversity,
      studentIdImage,
      selfieImage,
    });
    queryClient.invalidateQueries({ queryKey: ["verification", user.id] });
    setStep(1);
  };

  const resetForResubmit = () => {
    setSelectedUniversity("");
    setStudentIdImage(undefined);
    setSelfieImage(undefined);
    setStep(1);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ padding: theme.spacing.lg }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>Student verification</Text>
      <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
        Complete verification once and unlock every discount.
      </Text>

      <View style={{ marginTop: theme.spacing.md }}>
        <VerificationStatusPill status={status} />
      </View>

      {status === "rejected" ? (
        <View
          style={{
            backgroundColor: "rgba(229,72,77,0.1)",
            borderRadius: theme.radius.md,
            padding: theme.spacing.md,
            marginTop: theme.spacing.md,
          }}
        >
          <Text style={{ color: theme.colors.danger, fontWeight: "600" }}>Rejected</Text>
          <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
            Reason: {request?.reason || "Please review and resubmit."}
          </Text>
          <View style={{ marginTop: theme.spacing.md }}>
            <Button label="Resubmit" onPress={resetForResubmit} />
          </View>
        </View>
      ) : null}

      <View style={{ marginTop: theme.spacing.lg }}>
        <VerificationStepIndicator step={step} total={4} />

        {step === 1 ? (
          <View style={{ gap: theme.spacing.md }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Select your university</Text>
            <TextInput
              placeholder="Search university"
              placeholderTextColor={theme.colors.textMuted}
              value={search}
              onChangeText={setSearch}
              style={{
                borderWidth: 1,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                color: theme.colors.text,
                backgroundColor: theme.colors.surface,
              }}
            />
            <View style={{ gap: 8 }}>
              {filteredUniversities.slice(0, 8).map((name) => {
                const active = selectedUniversity === name;
                return (
                  <Pressable
                    key={name}
                    onPress={() => setSelectedUniversity(name)}
                    style={{
                      padding: theme.spacing.md,
                      borderRadius: theme.radius.md,
                      borderWidth: 1,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                      backgroundColor: active ? theme.colors.primarySoft : theme.colors.surface,
                    }}
                  >
                    <Text style={{ color: theme.colors.text }}>{name}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Button
              label="Continue"
              onPress={() => setStep(2)}
              disabled={!selectedUniversity}
            />
          </View>
        ) : null}

        {step === 2 ? (
          <View style={{ gap: theme.spacing.md }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Upload student ID</Text>
            {studentIdImage ? (
              <Image source={{ uri: studentIdImage }} style={{ height: 180, borderRadius: 16 }} />
            ) : (
              <View
                style={{
                  height: 160,
                  borderRadius: theme.radius.lg,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: theme.colors.surface,
                }}
              >
                <Text style={{ color: theme.colors.textMuted }}>No image selected</Text>
              </View>
            )}
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Button
                label="Take photo"
                variant="outline"
                onPress={async () => setStudentIdImage(await handlePickImage(true))}
              />
              <Button
                label="Choose from gallery"
                onPress={async () => setStudentIdImage(await handlePickImage(false))}
              />
            </View>
            <Button label="Continue" onPress={() => setStep(3)} disabled={!studentIdImage} />
          </View>
        ) : null}

        {step === 3 ? (
          <View style={{ gap: theme.spacing.md }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Selfie check</Text>
            {selfieImage ? (
              <Image source={{ uri: selfieImage }} style={{ height: 180, borderRadius: 16 }} />
            ) : (
              <View
                style={{
                  height: 160,
                  borderRadius: theme.radius.lg,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: theme.colors.surface,
                }}
              >
                <Text style={{ color: theme.colors.textMuted }}>No selfie yet</Text>
              </View>
            )}
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Button
                label="Take selfie"
                variant="outline"
                onPress={async () => setSelfieImage(await handlePickImage(true))}
              />
              <Button
                label="Choose from gallery"
                onPress={async () => setSelfieImage(await handlePickImage(false))}
              />
            </View>
            <Button label="Continue" onPress={() => setStep(4)} disabled={!selfieImage} />
          </View>
        ) : null}

        {step === 4 ? (
          <View style={{ gap: theme.spacing.md }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Review & submit</Text>
            <View style={{ gap: 8 }}>
              <Text style={{ color: theme.colors.textMuted }}>University</Text>
              <Text style={{ color: theme.colors.text }}>{selectedUniversity}</Text>
            </View>
            <View style={{ flexDirection: "row", gap: 12 }}>
              {studentIdImage ? <Image source={{ uri: studentIdImage }} style={{ height: 100, flex: 1, borderRadius: 12 }} /> : null}
              {selfieImage ? <Image source={{ uri: selfieImage }} style={{ height: 100, flex: 1, borderRadius: 12 }} /> : null}
            </View>
            <Button label="Submit verification" onPress={handleSubmit} />
            <Button label="Back" variant="outline" onPress={() => setStep(3)} />
          </View>
        ) : null}
      </View>

      <Pressable onPress={() => setFaqOpen((prev) => !prev)} style={{ marginTop: theme.spacing.lg }}>
        <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>Need help?</Text>
      </Pressable>
      {faqOpen ? (
        <View
          style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.md,
            marginTop: theme.spacing.md,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <Text style={{ color: theme.colors.textMuted }}>
            Upload clear photos, make sure your student ID is readable, and use good lighting for the
            selfie.
          </Text>
        </View>
      ) : null}

      {showConfetti ? (
        <ConfettiCannon count={120} origin={{ x: 0, y: 0 }} fadeOut onAnimationEnd={() => setShowConfetti(false)} />
      ) : null}
    </ScrollView>
  );
};
