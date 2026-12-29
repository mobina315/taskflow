"use client";

import Link from "next/link";
import { Button } from "@taskflow/ui";
import { useInvitation } from "../../hooks/useInvitation";
import { roleLabel } from "../../utils/roles";
import { EmployeeRegisterForm } from "../forms/EmployeeRegisterForm";
import { AuthCard, AuthCardSkeleton } from "../ui/AuthCard";
import { InvitationState } from "../ui/InvitationState";

const loginLink = (
  <p>
    حساب دارید؟{" "}
    <Link
      href="/login"
      className="font-semibold text-brand underline-offset-4 hover:underline"
    >
      وارد شوید
    </Link>
  </p>
);

export function InvitePage({ token }: { token: string | undefined }) {
  const state = useInvitation(token);

  if (state.status === "loading") return <AuthCardSkeleton />;

  if (state.status !== "valid" || !token) {
    return (
      <AuthCard title="دعوت‌نامه سازمان" footer={loginLink}>
        <InvitationState
          status={state.status === "valid" ? "invalid" : state.status}
          onRetry={state.retry}
        />
      </AuthCard>
    );
  }

  const { invitation } = state;
  return (
    <AuthCard
      title="دعوت به سازمان"
      description="برای پیوستن به تیم، ثبت‌نام خود را کامل کنید."
      footer={loginLink}
    >
      <div className="grid gap-4">
        <dl className="grid gap-3 rounded-md border border-border bg-surface-soft p-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-secondary-text">سازمان</dt>
            <dd className="font-medium">{invitation.organizationName}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-secondary-text">ایمیل دعوت</dt>
            <dd className="font-medium" dir="ltr">
              {invitation.email}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-secondary-text">نقش</dt>
            <dd className="font-medium">{roleLabel(invitation.role)}</dd>
          </div>
        </dl>
        <Button asChild size="lg" className="w-full">
          <Link href={`/register?token=${encodeURIComponent(token)}`}>
            ادامه و تکمیل ثبت‌نام
          </Link>
        </Button>
      </div>
    </AuthCard>
  );
}

export function RegisterPage({ token }: { token: string | undefined }) {
  const state = useInvitation(token);

  if (state.status === "loading") return <AuthCardSkeleton />;

  if (state.status !== "valid" || !token) {
    return (
      <AuthCard title="ثبت‌نام کارمند" footer={loginLink}>
        <InvitationState
          status={state.status === "valid" ? "invalid" : state.status}
          onRetry={state.retry}
        />
      </AuthCard>
    );
  }

  const { invitation } = state;
  return (
    <AuthCard
      title="تکمیل ثبت‌نام"
      description={
        <>
          دعوت به سازمان «{invitation.organizationName}» با نقش{" "}
          {roleLabel(invitation.role)}. ثبت‌نام کارمند فقط از طریق دعوت‌نامه
          مدیر سازمان انجام می‌شود.
        </>
      }
      footer={loginLink}
    >
      <EmployeeRegisterForm token={token} invitation={invitation} />
    </AuthCard>
  );
}
