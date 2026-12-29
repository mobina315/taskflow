"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button, Notice } from "@taskflow/ui";
import { ForgotPasswordForm } from "../forms/ForgotPasswordForm";
import { AuthCard } from "../ui/AuthCard";

const loginLink = (
  <p>
    <Link
      href="/login"
      className="font-semibold text-brand underline-offset-4 hover:underline"
    >
      بازگشت به صفحه ورود
    </Link>
  </p>
);

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthCard
        title="ایمیل خود را بررسی کنید"
        description="اگر این ایمیل در سامانه ثبت شده باشد، پیوند بازنشانی رمز عبور برای آن فرستاده می‌شود."
        footer={loginLink}
      >
        <div className="grid gap-4">
          <Notice tone="success" icon={<MailCheck size={16} aria-hidden />}>
            برای حفظ امنیت حساب، نتیجه جست‌وجوی ایمیل نمایش داده نمی‌شود. صندوق
            ورودی و پوشه هرزنامه خود را بررسی کنید.
          </Notice>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => setSent(false)}
          >
            ارسال برای ایمیل دیگر
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="بازیابی رمز عبور"
      description="ایمیل حساب خود را وارد کنید تا پیوند بازنشانی برای شما فرستاده شود."
      footer={loginLink}
    >
      <ForgotPasswordForm onSuccess={() => setSent(true)} />
    </AuthCard>
  );
}
