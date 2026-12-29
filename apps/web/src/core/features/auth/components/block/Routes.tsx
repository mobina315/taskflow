"use client";

import { useParams, useSearchParams } from "next/navigation";
import { InvitePage, RegisterPage } from "./InvitePage";
import { ResetPasswordPage } from "./ResetPasswordPage";

export function RegisterRoute() {
  const searchParams = useSearchParams();
  return <RegisterPage token={searchParams.get("token") ?? undefined} />;
}

export function ResetPasswordRoute() {
  const searchParams = useSearchParams();
  return <ResetPasswordPage token={searchParams.get("token") ?? undefined} />;
}

export function InviteRoute() {
  const params = useParams<{ token?: string | string[] }>();
  const token = Array.isArray(params.token) ? params.token[0] : params.token;
  return <InvitePage token={token} />;
}
