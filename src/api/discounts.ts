import { delay, withData } from "./db";

export async function listDiscounts() {
  await delay(500);
  return withData((data) => [...data.discounts]);
}

export async function getDiscountById(id: string) {
  await delay(200);
  return withData((data) => data.discounts.find((d) => d.id === id) ?? null);
}
