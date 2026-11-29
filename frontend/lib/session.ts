import { AuthUser } from "./types";

const TOKEN_KEY = "staywise_token";
const USER_KEY = "staywise_user";

export function saveSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem("staywise_admin");
}

export function readSessionUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function dashboardPath(user: AuthUser) {
  return user.role === "ADMIN" ? "/admin" : "/tenant";
}
