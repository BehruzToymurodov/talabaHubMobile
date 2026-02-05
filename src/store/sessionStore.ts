import { create } from "zustand";
import { auth } from "../api";
import { getItem, removeItem, setItem, storageKeys } from "../app/storage";
import { User } from "../types";

export type SessionState = {
  user: User | null;
  token: string | null;
  isReady: boolean;
  loading: boolean;
  error?: string | null;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    city: User["city"];
  }) => Promise<boolean>;
  logout: () => Promise<void>;
};

export const useSessionStore = create<SessionState>((set, get) => ({
  user: null,
  token: null,
  isReady: false,
  loading: false,
  error: null,
  bootstrap: async () => {
    const stored = await getItem<{ token: string; user: User }>(storageKeys.session);
    if (stored) {
      set({ user: stored.user, token: stored.token });
    }
    set({ isReady: true });
  },
  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const session = await auth.login(email, password);
      set({ user: session.user, token: session.token, loading: false });
      await setItem(storageKeys.session, session);
      return true;
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Login failed",
      });
      return false;
    }
  },
  register: async (payload) => {
    set({ loading: true, error: null });
    try {
      const session = await auth.register(payload);
      set({ user: session.user, token: session.token, loading: false });
      await setItem(storageKeys.session, session);
      return true;
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Registration failed",
      });
      return false;
    }
  },
  logout: async () => {
    set({ loading: true });
    await auth.logout();
    await removeItem(storageKeys.session);
    set({ user: null, token: null, loading: false });
  },
}));
