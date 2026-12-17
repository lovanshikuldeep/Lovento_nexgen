import "server-only";
import { cookies } from "next/headers";

const COOKIE = "lv_token";
const MAX_AGE = 60 * 60 * 24 * 30; // matches the 30 day API session TTL

export async function getToken(): Promise<string | null> {
  return (await cookies()).get(COOKIE)?.value ?? null;
}

export async function setToken(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearToken() {
  (await cookies()).delete(COOKIE);
}

export const SESSION_COOKIE = COOKIE;
