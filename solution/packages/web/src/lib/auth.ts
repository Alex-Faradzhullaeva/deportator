import { queryClient } from "./query-client";

const STORAGE_KEY = "skufuslugi-session";

export type SessionRole = "owner" | "officer";

export interface SessionUser {
  id: number;
  phone: string;
  lastName: string;
  firstName: string;
  middleName: string | null;
  role: SessionRole;
}

export interface Session {
  token: string;
  user: SessionUser;
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Session;
    return parsed.token && parsed.user ? parsed : null;
  } catch {
    return null;
  }
}

export function setSession(session: Session): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    return;
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    queryClient.clear();
  } catch {
    return;
  }
}

export function homeFor(role: SessionRole): string {
  return role === "officer" ? "/officer" : "/";
}

export function headerUser(session: Session): {
  name: string;
  roleLabel?: string;
} {
  const name = `${session.user.lastName} ${session.user.firstName}`.trim();
  if (session.user.role === "officer") {
    return { name, roleLabel: "Госслужащий" };
  }
  return { name };
}
