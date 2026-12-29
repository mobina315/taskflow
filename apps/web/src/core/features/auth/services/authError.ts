export const authErrorCodes = [
  "INVALID_CREDENTIALS",
  "INVITATION_INVALID",
  "INVITATION_EXPIRED",
  "INVITATION_ALREADY_ACCEPTED",
  "EMAIL_MISMATCH",
  "EMAIL_IN_USE",
  "RESET_TOKEN_INVALID",
  "RESET_TOKEN_EXPIRED",
  "NETWORK_ERROR",
  "UNKNOWN",
] as const;

export type AuthErrorCode = (typeof authErrorCodes)[number];

export function isAuthErrorCode(value: unknown): value is AuthErrorCode {
  return (
    typeof value === "string" &&
    (authErrorCodes as readonly string[]).includes(value)
  );
}

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message?: string) {
    super(message ?? code);
    this.name = "AuthError";
    this.code = code;
  }
}

export function isAuthError(error: unknown): error is AuthError {
  return error instanceof AuthError;
}
