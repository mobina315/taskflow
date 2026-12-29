"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button, Notice } from "@taskflow/ui";
import type { CreateOrganizationResult } from "../../types/auth";
import { CreateOrganizationForm } from "../forms/CreateOrganizationForm";
import { AuthCard } from "../ui/AuthCard";

export function CreateOrganizationPage() {
  const [created, setCreated] = useState<CreateOrganizationResult>();

  if (created) {
    return (
      <AuthCard
        title="سازمان شما آماده است"
        description="ثبت‌نام سازمان انجام شد و نقش «مدیر سازمان» به شما داده شد."
      >
        <div className="grid gap-4">
          <Notice tone="success" icon={<CheckCircle2 size={16} aria-hidden />}>
            <strong className="block font-semibold">
              سازمان «{created.organization.name}» ساخته شد
            </strong>
            <span>
              پیوند تأیید ایمیل هم برای شما فرستاده شد. می‌توانید همین حالا وارد
              فضای کاری سازمان شوید.
            </span>
          </Notice>
          <Button asChild size="lg" className="w-full">
            <Link href="/dashboard">رفتن به داشبورد</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <Link href="/login">رفتن به صفحه ورود</Link>
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="ساخت سازمان جدید"
      description="اطلاعات سازمان و حساب مدیر آن را وارد کنید."
      footer={
        <p>
          کارمند یک سازمان هستید؟ ثبت‌نام فقط با{" "}
          <Link
            href="/login"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            دعوت‌نامه مدیر سازمان
          </Link>{" "}
          و از صفحه ورود ممکن است.
        </p>
      }
    >
      <CreateOrganizationForm onSuccess={setCreated} />
    </AuthCard>
  );
}
