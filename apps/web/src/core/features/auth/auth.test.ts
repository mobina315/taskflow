import { describe, expect, it } from "vitest";
import { createMockAuthAdapter } from "./adapters/mockAuthAdapter";
import {
  createOrganizationSchema,
  employeeRegisterSchema,
  loginSchema,
  resetPasswordSchema,
} from "./schemas/auth";
import { authService } from "./services/authService";
import { safeRedirectPath } from "./utils/redirect";

describe("auth schemas", () => {
  it("validates login email and password", () => {
    expect(loginSchema.safeParse({ email: "", password: "", rememberMe: false }).success).toBe(false);
    expect(
      loginSchema.safeParse({
        email: "demo@taskflow.example",
        password: "secret",
        rememberMe: true,
      }).success,
    ).toBe(true);
  });

  it("validates password rules and confirmation match", () => {
    const base = {
      firstName: "سارا",
      lastName: "رضایی",
      email: "sara@taskflow.example",
      password: "Secret123",
      confirmPassword: "Secret123",
    };
    expect(employeeRegisterSchema.safeParse(base).success).toBe(true);
    expect(
      employeeRegisterSchema.safeParse({ ...base, password: "short1", confirmPassword: "short1" }).success,
    ).toBe(false);
    expect(
      employeeRegisterSchema.safeParse({ ...base, password: "onlyletters", confirmPassword: "onlyletters" }).success,
    ).toBe(false);
    const mismatch = employeeRegisterSchema.safeParse({
      ...base,
      confirmPassword: "Secret124",
    });
    expect(mismatch.success).toBe(false);
    if (!mismatch.success) {
      expect(mismatch.error.issues[0].path).toEqual(["confirmPassword"]);
    }
    expect(
      resetPasswordSchema.safeParse({ password: "NewSecret1", confirmPassword: "NewSecret1" }).success,
    ).toBe(true);
  });

  it("validates organization data and optional website", () => {
    const base = {
      organizationName: "آژانس نو",
      organizationWebsite: "",
      firstName: "علی",
      lastName: "محمدی",
      workEmail: "ali@example.com",
      password: "Secret123",
      confirmPassword: "Secret123",
    };
    expect(createOrganizationSchema.safeParse(base).success).toBe(true);
    expect(
      createOrganizationSchema.safeParse({ ...base, organizationWebsite: "https://example.com" }).success,
    ).toBe(true);
    expect(
      createOrganizationSchema.safeParse({ ...base, organizationWebsite: "not a url" }).success,
    ).toBe(false);
  });
});

describe("mock auth adapter", () => {
  const adapter = createMockAuthAdapter({ delayMs: 0 });

  it("reports every invitation state", async () => {
    expect((await adapter.getInvitation("valid-invite-token")).status).toBe("valid");
    expect((await adapter.getInvitation("expired-invite-token")).status).toBe("expired");
    expect((await adapter.getInvitation("accepted-invite-token")).status).toBe("already_accepted");
    expect((await adapter.getInvitation("unknown")).status).toBe("invalid");
  });

  it("registers an employee only with the invited email and consumes the token", async () => {
    const adapter = createMockAuthAdapter({ delayMs: 0 });
    await expect(
      adapter.registerEmployee({
        token: "valid-invite-token",
        firstName: "سارا",
        lastName: "رضایی",
        email: "other@taskflow.example",
        password: "Secret123",
      }),
    ).rejects.toMatchObject({ code: "EMAIL_MISMATCH" });

    const result = await adapter.registerEmployee({
      token: "valid-invite-token",
      firstName: "سارا",
      lastName: "رضایی",
      email: "sara@taskflow.example",
      password: "Secret123",
    });
    expect(result.membership.role).toBe("member");
    expect((await adapter.getInvitation("valid-invite-token")).status).toBe("already_accepted");
  });

  it("handles login, organization creation, and password reset", async () => {
    await expect(
      adapter.login({ email: "demo@taskflow.example", password: "wrong", rememberMe: false }),
    ).rejects.toMatchObject({ code: "INVALID_CREDENTIALS" });
    const session = await adapter.login({
      email: "demo@taskflow.example",
      password: "Taskflow123!",
      rememberMe: false,
    });
    expect(session.user.email).toBe("demo@taskflow.example");

    const created = await adapter.createOrganization({
      firstName: "علی",
      lastName: "محمدی",
      workEmail: "ali@example.com",
      password: "Secret123",
      organizationName: "آژانس نو",
    });
    expect(created.membership.role).toBe("organization_admin");
    expect(created.verificationRequired).toBe(true);

    expect(await adapter.requestPasswordReset({ email: "unknown@example.com" })).toEqual({
      submitted: true,
    });
    await expect(
      adapter.resetPassword({ token: "valid-reset-token", password: "Secret123" }),
    ).resolves.toBeUndefined();
    await expect(
      adapter.resetPassword({ token: "expired-reset-token", password: "Secret123" }),
    ).rejects.toMatchObject({ code: "RESET_TOKEN_EXPIRED" });
    await expect(
      adapter.resetPassword({ token: "unknown", password: "Secret123" }),
    ).rejects.toMatchObject({ code: "RESET_TOKEN_INVALID" });
  });

  it("uses the mock adapter by default", () => {
    expect(authService).toBeDefined();
    expect(typeof authService.login).toBe("function");
  });

  it("accepts only internal redirect paths after login", () => {
    expect(safeRedirectPath("/dashboard")).toBe("/dashboard");
    expect(safeRedirectPath("/dashboard?tab=tasks")).toBe("/dashboard?tab=tasks");
    expect(safeRedirectPath("https://example.com")).toBeNull();
    expect(safeRedirectPath("//example.com")).toBeNull();
    expect(safeRedirectPath("/\\example.com")).toBeNull();
    expect(safeRedirectPath(null)).toBeNull();
  });
});
