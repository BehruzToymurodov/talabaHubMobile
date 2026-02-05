import { delay, generateId, withData } from "./db";
import { User } from "../types";

export type AuthSession = {
  token: string;
  user: User;
};

export async function login(email: string, password: string): Promise<AuthSession> {
  await delay();
  return withData((data) => {
    const user = data.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== password) {
      throw new Error("Invalid credentials");
    }
    return {
      token: `token-${user.id}-${Date.now()}`,
      user,
    };
  });
}

export async function register(payload: {
  name: string;
  email: string;
  password: string;
  city: User["city"];
}): Promise<AuthSession> {
  await delay();
  return withData((data) => {
    const exists = data.users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase());
    if (exists) throw new Error("Email already in use");
    const user: User = {
      id: generateId("user"),
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: "student",
      city: payload.city,
    };
    data.users.push(user);
    return {
      token: `token-${user.id}-${Date.now()}`,
      user,
    };
  });
}

export async function logout() {
  await delay(200);
  return true;
}
