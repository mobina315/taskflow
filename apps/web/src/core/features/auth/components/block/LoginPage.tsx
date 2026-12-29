"use client";

import Link from "next/link";
import { AuthCard } from "../ui/AuthCard";
import { LoginForm } from "../forms/LoginForm";

export function LoginPage() {
  return (
    <AuthCard
      title="ورود به TaskFlow"
      description="برای دیدن پروژه‌ها و وظایف تیم خود وارد شوید."
      footer={
        <p>
          می‌خواهید سازمان تازه‌ای بسازید؟{" "}
          <Link
            href="/create-organization"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            ساخت سازمان
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
