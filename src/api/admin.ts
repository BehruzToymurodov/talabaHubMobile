import { delay, generateId, withData } from "./db";
import { Brand, Discount, VerificationRequest, User } from "../types";

export async function listVerifications() {
  await delay(400);
  return withData((data) => [...data.verifications]);
}

export async function listUsers() {
  await delay(300);
  return withData((data) => [...data.users]);
}

export async function approveVerification(userId: string) {
  await delay(500);
  return withData((data) => {
    const request = data.verifications.find((v) => v.userId === userId);
    if (!request) throw new Error("Verification not found");
    request.status = "verified";
    request.reason = undefined;
    request.reviewedAt = new Date().toISOString();
    return request;
  });
}

export async function rejectVerification(userId: string, reason: string) {
  await delay(500);
  return withData((data) => {
    const request = data.verifications.find((v) => v.userId === userId);
    if (!request) throw new Error("Verification not found");
    request.status = "rejected";
    request.reason = reason;
    request.reviewedAt = new Date().toISOString();
    return request;
  });
}

export async function createBrand(payload: Omit<Brand, "id">) {
  await delay(400);
  return withData((data) => {
    const brand: Brand = { ...payload, id: generateId("brand") };
    data.brands.push(brand);
    return brand;
  });
}

export async function updateBrand(payload: Brand) {
  await delay(400);
  return withData((data) => {
    const idx = data.brands.findIndex((b) => b.id === payload.id);
    if (idx === -1) throw new Error("Brand not found");
    data.brands[idx] = payload;
    return payload;
  });
}

export async function deleteBrand(id: string) {
  await delay(300);
  return withData((data) => {
    data.brands = data.brands.filter((b) => b.id !== id);
    data.discounts = data.discounts.filter((d) => d.brandId !== id);
    return true;
  });
}

export async function createDiscount(payload: Omit<Discount, "id">) {
  await delay(400);
  return withData((data) => {
    const discount: Discount = { ...payload, id: generateId("disc") };
    data.discounts.push(discount);
    return discount;
  });
}

export async function updateDiscount(payload: Discount) {
  await delay(400);
  return withData((data) => {
    const idx = data.discounts.findIndex((d) => d.id === payload.id);
    if (idx === -1) throw new Error("Discount not found");
    data.discounts[idx] = payload;
    return payload;
  });
}

export async function deleteDiscount(id: string) {
  await delay(300);
  return withData((data) => {
    data.discounts = data.discounts.filter((d) => d.id !== id);
    return true;
  });
}
