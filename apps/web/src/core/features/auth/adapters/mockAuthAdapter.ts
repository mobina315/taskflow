import { AuthError } from "../services/authError";
import {
  clearMockSession,
  saveMockSession,
} from "../services/authSession";
import type {
  AcceptInvitationRequest,
  AcceptInvitationResult,
  AuthService,
  AuthUser,
  CreateOrganizationRequest,
  CreateOrganizationResult,
  InvitationLookup,
  InvitationSummary,
  LoginRequest,
  OrganizationMembership,
  RegisterEmployeeRequest,
  RegisterEmployeeResult,
  RequestPasswordResetResult,
  ResetPasswordRequest,
} from "../types/auth";

/**
 * Frontend-only mock. It never persists passwords or invitation tokens.
 * It stores a non-sensitive mock session (user id, name, memberships) so
 * the protected routes can tell whether the mock user is signed in.
 * Tokens simulate the states the real backend will validate:
 * - invitation: valid-invite-token, expired-invite-token, accepted-invite-token
 * - reset: valid-reset-token, expired-reset-token
 */
const DEMO_USER: AuthUser = {
  id: "user_demo",
  firstName: "مبینا",
  lastName: "احمدی",
  email: "demo@taskflow.example",
};
const DEMO_PASSWORD = "Taskflow123!";
const DEMO_MEMBERSHIP: OrganizationMembership = {
  organizationId: "org_taskflow",
  organizationName: "تیم محصول",
  role: "organization_admin",
};

const INVITATION: InvitationSummary = {
  organizationName: "تیم محصول",
  email: "sara@taskflow.example",
  role: "member",
  expiresAt: "2027-01-15T12:00:00.000Z",
};

const VALID_INVITE_TOKEN = "valid-invite-token";
const EXPIRED_INVITE_TOKEN = "expired-invite-token";
const ACCEPTED_INVITE_TOKEN = "accepted-invite-token";
const VALID_RESET_TOKEN = "valid-reset-token";
const EXPIRED_RESET_TOKEN = "expired-reset-token";

export interface MockAuthAdapterOptions {
  delayMs?: number;
}

export function createMockAuthAdapter({
  delayMs = 500,
}: MockAuthAdapterOptions = {}): AuthService {
  const acceptedInvitations = new Set<string>();
  let userSequence = 1;
  let organizationSequence = 1;

  const wait = () =>
    delayMs > 0
      ? new Promise<void>((resolve) => setTimeout(resolve, delayMs))
      : Promise.resolve();

  const findInvitation = (token: string): InvitationLookup => {
    if (acceptedInvitations.has(token) || token === ACCEPTED_INVITE_TOKEN) {
      return { status: "already_accepted" };
    }
    if (token === EXPIRED_INVITE_TOKEN) return { status: "expired" };
    if (token === VALID_INVITE_TOKEN) {
      return { status: "valid", invitation: { ...INVITATION } };
    }
    return { status: "invalid" };
  };

  const invitationError = (status: Exclude<InvitationLookup["status"], "valid">) => {
    switch (status) {
      case "expired":
        return new AuthError("INVITATION_EXPIRED");
      case "already_accepted":
        return new AuthError("INVITATION_ALREADY_ACCEPTED");
      default:
        return new AuthError("INVITATION_INVALID");
    }
  };

  function acceptInvitation({
    token,
  }: AcceptInvitationRequest): Promise<AcceptInvitationResult> {
    const lookup = findInvitation(token);
    if (lookup.status !== "valid") throw invitationError(lookup.status);
    acceptedInvitations.add(token);
    return wait().then(() => ({
      membership: {
        organizationId: "org_taskflow",
        organizationName: lookup.invitation.organizationName,
        role: lookup.invitation.role,
      },
    }));
  }

  return {
    async login({ email, password, rememberMe }: LoginRequest) {
      await wait();
      if (
        email.toLowerCase() !== DEMO_USER.email ||
        password !== DEMO_PASSWORD
      ) {
        throw new AuthError("INVALID_CREDENTIALS");
      }
      const session = {
        user: { ...DEMO_USER },
        memberships: [{ ...DEMO_MEMBERSHIP }],
      };
      saveMockSession(session, rememberMe);
      return session;
    },

    async registerEmployee({
      token,
      firstName,
      lastName,
      email,
    }: RegisterEmployeeRequest): Promise<RegisterEmployeeResult> {
      await wait();
      const lookup = findInvitation(token);
      if (lookup.status !== "valid") throw invitationError(lookup.status);
      if (email.toLowerCase() !== lookup.invitation.email.toLowerCase()) {
        throw new AuthError("EMAIL_MISMATCH");
      }
      const { membership } = await acceptInvitation({ token });
      const result: RegisterEmployeeResult = {
        user: {
          id: `user_${userSequence++}`,
          firstName,
          lastName,
          email: lookup.invitation.email,
        },
        membership,
      };
      saveMockSession({ user: result.user, memberships: [membership] });
      return result;
    },

    async createOrganization({
      firstName,
      lastName,
      workEmail,
      organizationName,
      organizationWebsite,
    }: CreateOrganizationRequest): Promise<CreateOrganizationResult> {
      await wait();
      if (workEmail.toLowerCase() === DEMO_USER.email) {
        throw new AuthError("EMAIL_IN_USE");
      }
      const organizationId = `org_${organizationSequence++}`;
      const organization = {
        id: organizationId,
        name: organizationName,
        ...(organizationWebsite ? { website: organizationWebsite } : {}),
      };
      const user: AuthUser = {
        id: `user_${userSequence++}`,
        firstName,
        lastName,
        email: workEmail,
      };
      const membership: OrganizationMembership = {
        organizationId,
        organizationName,
        role: "organization_admin",
      };
      saveMockSession({ user, memberships: [membership] });
      return {
        user,
        organization,
        membership,
        verificationRequired: true,
      };
    },

    async getInvitation(token: string) {
      await wait();
      return findInvitation(token);
    },

    acceptInvitation,

    async requestPasswordReset(): Promise<RequestPasswordResetResult> {
      await wait();
      // Always the same response so registered emails are never revealed.
      return { submitted: true };
    },

    async resetPassword({ token }: ResetPasswordRequest): Promise<void> {
      await wait();
      if (token === VALID_RESET_TOKEN) return;
      if (token === EXPIRED_RESET_TOKEN) {
        throw new AuthError("RESET_TOKEN_EXPIRED");
      }
      throw new AuthError("RESET_TOKEN_INVALID");
    },

    async logout(): Promise<void> {
      clearMockSession();
      await wait();
    },
  };
}
