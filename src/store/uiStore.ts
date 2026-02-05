import { create } from "zustand";

export type ToastType = "success" | "error" | "info";

export type ToastState = {
  toast: { id: number; message: string; type: ToastType } | null;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
};

export const useToastStore = create<ToastState>((set) => ({
  toast: null,
  showToast: (message, type = "info") =>
    set({ toast: { id: Date.now(), message, type } }),
  hideToast: () => set({ toast: null }),
}));
