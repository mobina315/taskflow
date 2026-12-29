import type { AuthRole } from "../types/auth";

const roleLabels: Record<AuthRole, string> = {
  organization_admin: "مدیر سازمان",
  member: "عضو تیم",
};

export function roleLabel(role: AuthRole): string {
  return roleLabels[role];
}
