import { getItem, setItem, storageKeys } from "../app/storage";

export type OnboardingProgress = {
  verified: boolean;
  explored: boolean;
  saved: boolean;
  seen: boolean;
  confettiShown: boolean;
};

type OnboardingMap = Record<string, OnboardingProgress>;

const defaultProgress: OnboardingProgress = {
  verified: false,
  explored: false,
  saved: false,
  seen: false,
  confettiShown: false,
};

export async function getOnboardingProgress(userId: string): Promise<OnboardingProgress> {
  const map = (await getItem<OnboardingMap>(storageKeys.onboarding)) ?? {};
  return map[userId] ?? { ...defaultProgress };
}

export async function setOnboardingProgress(userId: string, progress: OnboardingProgress) {
  const map = (await getItem<OnboardingMap>(storageKeys.onboarding)) ?? {};
  map[userId] = progress;
  await setItem(storageKeys.onboarding, map);
  return map[userId];
}

export async function markOnboarding(userId: string, patch: Partial<OnboardingProgress>) {
  const current = await getOnboardingProgress(userId);
  const next = { ...current, ...patch };
  await setOnboardingProgress(userId, next);
  return next;
}

export function isOnboardingComplete(progress: OnboardingProgress) {
  return progress.verified && progress.explored && progress.saved;
}
