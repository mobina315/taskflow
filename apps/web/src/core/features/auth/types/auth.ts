export type AuthRole = "organization_admin" | "member";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Organization {
  id: string;
  name: string;
  website?: string;
}

/**
 * Organization membership is kept separate from the user account.
 * Role and permissions are assigned by the organization, never by the user.
 */
export interface OrganizationMembership {
  organizationId: string;
  organizationName: string;
  role: AuthRole;
}

export interface AuthSession {
  user: AuthUser;
  memberships: OrganizationMembership[];
}

export interface InvitationSummary {
  organizationName: string;
  email: string;
  role: AuthRole;
  expiresAt: string;
}

export type InvitationLookup =
  | { status: "valid"; invitation: InvitationSummary }
  | { status: "expired" }
  | { status: "invalid" }
  | { status: "already_accepted" };

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterEmployeeRequest {
  token: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface RegisterEmployeeResult {
  user: AuthUser;
  membership: OrganizationMembership;
}

export interface AcceptInvitationRequest {
  token: string;
}

export interface AcceptInvitationResult {
  membership: OrganizationMembership;
}

export interface CreateOrganizationRequest {
  firstName: string;
  lastName: string;
  workEmail: string;
  password: string;
  organizationName: string;
  organizationWebsite?: string;
}

export interface CreateOrganizationResult {
  user: AuthUser;
  organization: Organization;
  membership: OrganizationMembership;
  verificationRequired: boolean;
}

export interface RequestPasswordResetRequest {
  email: string;
}

export interface RequestPasswordResetResult {
  submitted: true;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

/**
 * Contract shared by the mock adapter and the future API adapter.
 * UI components and hooks depend only on this interface.
 */
export interface AuthService {
  login(request: LoginRequest): Promise<AuthSession>;
  registerEmployee(
    request: RegisterEmployeeRequest,
  ): Promise<RegisterEmployeeResult>;
  createOrganization(
    request: CreateOrganizationRequest,
  ): Promise<CreateOrganizationResult>;
  getInvitation(token: string): Promise<InvitationLookup>;
  acceptInvitation(
    request: AcceptInvitationRequest,
  ): Promise<AcceptInvitationResult>;
  requestPasswordReset(
    request: RequestPasswordResetRequest,
  ): Promise<RequestPasswordResetResult>;
  resetPassword(request: ResetPasswordRequest): Promise<void>;
  logout(): Promise<void>;
}
