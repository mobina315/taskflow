"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleAlert, Clock, KeyRound } from "lucide-react";
import { Button } from "@taskflow/ui";
import {
  ResetPasswordForm,
  type ResetTokenErrorCode,
} from "../forms/ResetPasswordForm";
import { AuthCard } from "../ui/AuthCard";
import { StatusPanel } from "../ui/StatusPanel";

type ResetState = "form" | "success" | ResetTokenErrorCode;

export function ResetPasswordPage({ token }: { token: string | undefined }) {
  const [state, setState] = useState<ResetState>(token ? "form" : "RESET_TOKEN_INVALID");

  if (state === "success") {
    return (
      <AuthCard title="رمز عبور تغییر کرد">
        <div className="grid gap-4">
          <StatusPanel
            tone="success"
            icon={<KeyRound size={16} aria-hidden />}
            title="رمز عبور تازه ذخیره شد"
            actions={
              <Button asChild size="lg" className="w-full">
                <Link href="/login">رفتن به صفحه ورود</Link>
              </Button>
            }
          >
            اکنون می‌توانید با رمز عبور تازه وارد حساب خود شوید.
          </StatusPanel>
        </div>
      </AuthCard>
    );
  }

  if (state !== "form" || !token) {
    const expired = state === "RESET_TOKEN_EXPIRED";
    return (
      <AuthCard title="بازنشانی رمز عبور">
        <StatusPanel
          tone={expired ? "warning" : "danger"}
          icon={
            expired ? (
              <Clock size={16} aria-hidden />
            ) : (
              <CircleAlert size={16} aria-hidden />
            )
          }
          title={
            expired
              ? "مهلت بازنشانی رمز عبور گذشته است"
              : "پیوند بازنشانی معتبر نیست"
          }
          actions={
            <>
              <Button asChild>
                <Link href="/forgot-password">درخواست پیوند تازه</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/login">رفتن به صفحه ورود</Link>
              </Button>
            </>
          }
        >
          {expired
            ? "پیوند تازه‌ای برای بازنشانی رمز عبور درخواست کنید."
            : "این پیوند ناقص یا نامعتبر است. دوباره درخواست بازنشانی بفرستید."}
        </StatusPanel>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="تعیین رمز عبور تازه"
      description="رمز عبور تازه خود را وارد کنید. رمز عبور باید حداقل ۸ کاراکتر و شامل حرف و عدد باشد."
    >
      <ResetPasswordForm
        token={token}
        onSuccess={() => setState("success")}
        onTokenError={(code) => setState(code)}
      />
    </AuthCard>
  );
}
