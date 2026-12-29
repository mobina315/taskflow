import type { AuthSession } from "../types/auth";

export const AUTH_SESSION_COOKIE = "taskflow_session";
const STORAGE_KEY = "taskflow.auth.session";

function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

/**
 * Mock-only session persistence used to gate protected routes.
 * It stores only non-sensitive identity data (no passwords, tokens, or
 * invitation data). A real backend replaces this with an HttpOnly cookie
 * that uses the same cookie name configured for the proxy.
 */
export function saveMockSession(session: AuthSession, rememberMe = false) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage can be blocked; the cookie alone still gates the routes.
  }
  const maxAge = rememberMe ? "; Max-Age=2592000" : "";
  document.cookie = `${AUTH_SESSION_COOKIE}=1; Path=/; SameSite=Lax${maxAge}`;
}

export function readMockSession(): AuthSession | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession> | null;
    if (
      !parsed?.user?.id ||
      !parsed.user.email ||
      !Array.isArray(parsed.memberships)
    ) {
      return null;
    }
    return parsed as AuthSession;
  } catch {
    return null;
  }
}

export function clearMockSession() {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore blocked storage.
  }
  document.cookie = `${AUTH_SESSION_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
