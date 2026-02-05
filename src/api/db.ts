import { getItem, setItem, storageKeys } from "../app/storage";
import { seedData } from "../data/seed";
import { DataStore } from "../types";

const DATA_VERSION = 1;

export async function loadData(): Promise<DataStore> {
  const stored = await getItem<DataStore>(storageKeys.data);
  if (!stored || stored.version !== DATA_VERSION) {
    const seeded = seedData();
    await setItem(storageKeys.data, seeded);
    return seeded;
  }
  return stored;
}

export async function saveData(data: DataStore): Promise<void> {
  await setItem(storageKeys.data, data);
}

export async function withData<T>(fn: (data: DataStore) => T | Promise<T>) {
  const data = await loadData();
  const result = await fn(data);
  await saveData(data);
  return result;
}

export function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
