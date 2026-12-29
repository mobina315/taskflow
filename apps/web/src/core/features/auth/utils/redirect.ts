export const AUTHENTICATED_HOME = "/dashboard";

/**
 * Accepts only internal absolute paths so the `next` query parameter
 * cannot be used as an open redirect.
 */
export function safeRedirectPath(
  value: string | null | undefined,
): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  if (value.includes("\\")) return null;
  return value;
}
