import { delay, withData } from "./db";

export async function listSaved(userId: string) {
  await delay(250);
  return withData((data) => data.savedByUser[userId] ?? []);
}

export async function toggleSaved(userId: string, discountId: string) {
  await delay(250);
  return withData((data) => {
    const current = data.savedByUser[userId] ?? [];
    const exists = current.includes(discountId);
    const next = exists ? current.filter((id) => id !== discountId) : [discountId, ...current];
    data.savedByUser[userId] = next;
    return next;
  });
}
