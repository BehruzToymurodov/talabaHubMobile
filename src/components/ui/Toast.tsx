import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { MotiView } from "moti";
import { useTheme } from "../../app/ThemeProvider";
import { useToastStore } from "../../store/uiStore";

export const ToastHost: React.FC = () => {
  const { toast, hideToast } = useToastStore();
  const { theme } = useTheme();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => hideToast(), 2200);
    return () => clearTimeout(timer);
  }, [toast, hideToast]);

  if (!toast) return null;

  const tones = {
    success: theme.colors.success,
    error: theme.colors.danger,
    info: theme.colors.primary,
  };

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        bottom: 40,
        left: 20,
        right: 20,
        alignItems: "center",
      }}
    >
      <MotiView
        from={{ opacity: 0, translateY: 10 }}
        animate={{ opacity: 1, translateY: 0 }}
        exit={{ opacity: 0, translateY: 10 }}
        transition={{ type: "timing", duration: 200 }}
        style={{
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.md,
          paddingVertical: 10,
          paddingHorizontal: 16,
          borderWidth: 1,
          borderColor: theme.colors.border,
          shadowColor: theme.colors.shadow,
          shadowOpacity: 0.2,
          shadowOffset: { width: 0, height: 6 },
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        <Text style={{ color: tones[toast.type], fontWeight: "600" }}>{toast.message}</Text>
      </MotiView>
    </View>
  );
};
