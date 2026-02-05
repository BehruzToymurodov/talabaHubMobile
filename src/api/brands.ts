import { delay, withData } from "./db";

export async function listBrands() {
  await delay(400);
  return withData((data) => [...data.brands]);
}

export async function getBrandById(id: string) {
  await delay(200);
  return withData((data) => data.brands.find((b) => b.id === id) ?? null);
}
