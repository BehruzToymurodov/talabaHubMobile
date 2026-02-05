import React, { useState } from "react";
import { FlatList, Text, TextInput, View } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { admin } from "../../api";
import { useTheme } from "../../app/ThemeProvider";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { VerificationStatusPill } from "../../components/verification/VerificationStatusPill";
import { useTranslation } from "react-i18next";

export const AdminVerificationsScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [rejectingUser, setRejectingUser] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const { data: verificationList = [] } = useQuery({
    queryKey: ["admin", "verifications"],
    queryFn: admin.listVerifications,
  });

  const { data: users = [] } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: admin.listUsers,
  });

  const getUserName = (userId: string) => users.find((u) => u.id === userId)?.name ?? userId;

  const handleApprove = async (userId: string) => {
    await admin.approveVerification(userId);
    queryClient.invalidateQueries({ queryKey: ["admin", "verifications"] });
    queryClient.invalidateQueries({ queryKey: ["verification", userId] });
  };

  const handleReject = async () => {
    if (!rejectingUser) return;
    await admin.rejectVerification(rejectingUser, reason || "Please resubmit with clearer images.");
    setRejectingUser(null);
    setReason("");
    queryClient.invalidateQueries({ queryKey: ["admin", "verifications"] });
    queryClient.invalidateQueries({ queryKey: ["verification", rejectingUser] });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg }}>
      <Text style={[theme.typography.title, { color: theme.colors.text }]}>{t("adminVerificationsTitle")}</Text>

      <FlatList
        data={verificationList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: theme.spacing.md, gap: theme.spacing.md }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: theme.colors.card,
              borderRadius: theme.radius.lg,
              padding: theme.spacing.md,
              borderWidth: 1,
              borderColor: theme.colors.border,
              gap: 8,
            }}
          >
            <Text style={{ color: theme.colors.text, fontWeight: "600" }}>{getUserName(item.userId)}</Text>
            <Text style={{ color: theme.colors.textMuted }}>{item.university}</Text>
            <VerificationStatusPill status={item.status} />
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Button label="Approve" onPress={() => handleApprove(item.userId)} />
              <Button label="Reject" variant="outline" onPress={() => setRejectingUser(item.userId)} />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: theme.colors.textMuted }}>No verification requests.</Text>}
      />

      <Modal visible={!!rejectingUser} title="Reject verification" onClose={() => setRejectingUser(null)}>
        <Text style={{ color: theme.colors.textMuted, marginBottom: theme.spacing.sm }}>
          Give a clear reason so the student can fix it quickly.
        </Text>
        <TextInput
          placeholder="Reason"
          placeholderTextColor={theme.colors.textMuted}
          value={reason}
          onChangeText={setReason}
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            padding: theme.spacing.md,
            color: theme.colors.text,
            backgroundColor: theme.colors.surface,
            marginBottom: theme.spacing.md,
          }}
        />
        <Button label="Send rejection" onPress={handleReject} />
      </Modal>
    </View>
  );
};
