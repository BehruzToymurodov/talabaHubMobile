import { delay, generateId, withData } from "./db";
import { Redemption } from "../types";

export async function createRedemption(payload: {
  userId: string;
  discountId: string;
  code: string;
}) {
  await delay(300);
  return withData((data) => {
    const redemption: Redemption = {
      id: generateId("red"),
      userId: payload.userId,
      discountId: payload.discountId,
      code: payload.code,
      createdAt: new Date().toISOString(),
    };
    data.redemptions.unshift(redemption);
    return redemption;
  });
}

export async function listRedemptions(userId: string) {
  await delay(300);
  return withData((data) => data.redemptions.filter((r) => r.userId === userId));
}
