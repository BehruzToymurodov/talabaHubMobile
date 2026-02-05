import React from "react";
import { Text, View } from "react-native";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { useTheme } from "../../app/ThemeProvider";

export const WhyVerificationModal: React.FC<{ visible: boolean; onClose: () => void }> = ({
  visible,
  onClose,
}) => {
  const { theme } = useTheme();
  return (
    <Modal visible={visible} title="Why verification?" onClose={onClose}>
      <View style={{ gap: theme.spacing.md }}>
        <Text style={{ color: theme.colors.textMuted }}>
          Verification keeps discounts fair for students. It unlocks full access, QR codes for in-store
          offers, and protects partner benefits.
        </Text>
        <Button label="Got it" onPress={onClose} />
      </View>
    </Modal>
  );
};
