import {
  AuthError,
  isAuthErrorCode,
  type AuthErrorCode,
} from "../services/authError";
import type {
  AcceptInvitationRequest,
  AcceptInvitationResult,
  AuthService,
  AuthSession,
  CreateOrganizationRequest,
  CreateOrganizationResult,
  InvitationLookup,
  LoginRequest,
  RegisterEmployeeRequest,
  RegisterEmployeeResult,
  RequestPasswordResetRequest,
  RequestPasswordResetResult,
  ResetPasswordRequest,
} from "../types/auth";

/**
 * Expected backend endpoints (relative to baseUrl):
 * POST /auth/login
 * POST /auth/employee-registration
 * POST /auth/organizations
 * GET  /auth/invitations/:token
 * POST /auth/invitations/accept
 * POST /auth/password-reset
 * POST /auth/password-reset/confirm
 * POST /auth/logout
 *
 * Errors return a JSON body with a `code` from AuthErrorCode.
 * Sessions are carried only by secure cookies (credentials: "include").
 */
export interface ApiAuthAdapterOptions {
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}

export function createApiAuthAdapter({
  baseUrl = process.env.NEXT_PUBLIC_AUTH_API_BASE_URL ?? "/api",
  fetchImpl = fetch,
}: ApiAuthAdapterOptions = {}): AuthService {
  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    let response: Response;
    try {
      response = await fetchImpl(`${baseUrl}${path}`, {
        ...init,
        credentials: "include",
        headers: { "Content-Type": "application/json", ...init?.headers },
      });
    } catch {
      throw new AuthError("NETWORK_ERROR");
    }
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as {
        code?: string;
      } | null;
      const code: AuthErrorCode = isAuthErrorCode(body?.code)
        ? body.code
        : "UNKNOWN";
      throw new AuthError(code);
    }
    if (response.status === 204) return undefined as T;
    return (await response.json()) as T;
  }

  const post = <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) });

  return {
    login: (body: LoginRequest) => post<AuthSession>("/auth/login", body),
    registerEmployee: (body: RegisterEmployeeRequest) =>
      post<RegisterEmployeeResult>("/auth/employee-registration", body),
    createOrganization: (body: CreateOrganizationRequest) =>
      post<CreateOrganizationResult>("/auth/organizations", body),
    getInvitation: (token: string) =>
      request<InvitationLookup>(
        `/auth/invitations/${encodeURIComponent(token)}`,
      ),
    acceptInvitation: (body: AcceptInvitationRequest) =>
      post<AcceptInvitationResult>("/auth/invitations/accept", body),
    requestPasswordReset: (body: RequestPasswordResetRequest) =>
      post<RequestPasswordResetResult>("/auth/password-reset", body),
    resetPassword: (body: ResetPasswordRequest) =>
      post<void>("/auth/password-reset/confirm", body),
    logout: () => post<void>("/auth/logout", {}),
  };
}
