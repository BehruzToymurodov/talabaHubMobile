import { delay, generateId, withData } from "./db";
import { VerificationRequest, VerificationStatus } from "../types";

export async function getVerification(userId: string) {
  await delay(300);
  return withData((data) => data.verifications.find((v) => v.userId === userId) ?? null);
}

export async function submitVerification(payload: {
  userId: string;
  university: string;
  studentIdImage?: string;
  selfieImage?: string;
}) {
  await delay(700);
  return withData((data) => {
    const existing = data.verifications.find((v) => v.userId === payload.userId);
    const now = new Date().toISOString();
    if (existing) {
      existing.university = payload.university;
      existing.studentIdImage = payload.studentIdImage;
      existing.selfieImage = payload.selfieImage;
      existing.status = "pending";
      existing.reason = undefined;
      existing.submittedAt = now;
      return existing;
    }
    const request: VerificationRequest = {
      id: generateId("ver"),
      userId: payload.userId,
      university: payload.university,
      studentIdImage: payload.studentIdImage,
      selfieImage: payload.selfieImage,
      status: "pending",
      submittedAt: now,
    };
    data.verifications.push(request);
    return request;
  });
}

export async function updateVerificationStatus(payload: {
  userId: string;
  status: VerificationStatus;
  reason?: string;
}) {
  await delay(600);
  return withData((data) => {
    const request = data.verifications.find((v) => v.userId === payload.userId);
    if (!request) throw new Error("Verification not found");
    request.status = payload.status;
    request.reason = payload.reason;
    request.reviewedAt = new Date().toISOString();
    return request;
  });
}
