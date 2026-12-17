"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { safeNext } from "@/lib/auth";
import { clearToken, getToken, setToken } from "@/lib/session";
import type { User } from "@/lib/types";
import { formValues, type FormState } from "./state";

type SessionResponse = { token: string; user: User };

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd, ["email"]);
  let res: SessionResponse;
  try {
    res = await api<SessionResponse>("/auth/login", {
      method: "POST",
      json: { email: fd.get("email"), password: fd.get("password") },
    });
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "Something went wrong", values };
  }
  await setToken(res.token);
  const next = safeNext(fd.get("next"), res.user.role === "admin" ? "/admin" : "/");
  redirect(next);
}

export async function register(_prev: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd, ["name", "email", "phone"]);
  if (fd.get("password") !== fd.get("confirm_password")) {
    return { fieldErrors: { confirm_password: "Passwords do not match" }, values };
  }
  let res: SessionResponse;
  try {
    res = await api<SessionResponse>("/auth/register", {
      method: "POST",
      json: {
        user: {
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone") || null,
          password: fd.get("password"),
        },
      },
    });
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message, fieldErrors: e.fieldErrors, values };
    return { error: "Something went wrong", values };
  }
  await setToken(res.token);
  redirect(safeNext(fd.get("next"), "/"));
}

export async function logout() {
  const token = await getToken();
  if (token) {
    // Revoke server-side too; ignore failures (token may already be expired).
    await api("/auth/logout", { method: "DELETE", token }).catch(() => {});
  }
  await clearToken();
  redirect("/");
}
