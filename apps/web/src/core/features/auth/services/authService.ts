import { createApiAuthAdapter } from "../adapters/apiAuthAdapter";
import { createMockAuthAdapter } from "../adapters/mockAuthAdapter";
import type { AuthService } from "../types/auth";

export type AuthAdapterMode = "mock" | "api";

export function getAuthAdapterMode(): AuthAdapterMode {
  return process.env.NEXT_PUBLIC_AUTH_ADAPTER === "api" ? "api" : "mock";
}

export function createAuthService(mode: AuthAdapterMode): AuthService {
  return mode === "api" ? createApiAuthAdapter() : createMockAuthAdapter();
}

/**
 * Single service used by the auth feature. Switch to the API adapter with
 * NEXT_PUBLIC_AUTH_ADAPTER=api (and optional NEXT_PUBLIC_AUTH_API_BASE_URL).
 */
export const authService: AuthService = createAuthService(getAuthAdapterMode());
