import AsyncStorage from "@react-native-async-storage/async-storage";

export const storageKeys = {
  session: "talabahub.session",
  theme: "talabahub.theme",
  lang: "talabahub.lang",
  data: "talabahub.data",
  onboarding: "talabahub.onboarding",
} as const;

export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function removeItem(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}
