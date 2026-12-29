"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import {
  Button,
  Checkbox,
  FormField,
  Input,
  Label,
  Notice,
} from "@taskflow/ui";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import { useAuthForm } from "../../hooks/useAuthForm";
import { loginSchema, type LoginValues } from "../../schemas/auth";
import { authService } from "../../services/authService";
import {
  AUTHENTICATED_HOME,
  safeRedirectPath,
} from "../../utils/redirect";
import { PasswordInput } from "../ui/PasswordInput";

export function LoginForm() {
  const router = useRouter();
  const {
    register,
    formState: { errors, isSubmitting },
    submit,
    serverError,
  } = useAuthForm<LoginValues>({
    schema: loginSchema,
    defaultValues: { email: "", password: "", rememberMe: false },
    onSubmit: async ({ email, password, rememberMe }) => {
      await authService.login({ email, password, rememberMe });
      const next = safeRedirectPath(
        new URLSearchParams(window.location.search).get("next"),
      );
      router.replace(next ?? AUTHENTICATED_HOME);
    },
  });

  return (
    <form className={formStyles.form} onSubmit={submit} noValidate>
      {serverError && (
        <Notice tone="danger" icon={<CircleAlert size={16} aria-hidden />}>
          {serverError.message}
        </Notice>
      )}
      <FormField label="ایمیل" error={errors.email?.message}>
        <Input
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder="name@example.com"
          {...register("email")}
        />
      </FormField>
      <FormField label="رمز عبور" error={errors.password?.message}>
        <PasswordInput
          autoComplete="current-password"
          placeholder="••••••••"
          {...register("password")}
        />
      </FormField>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className={formStyles.choice}>
          <Checkbox id="remember-me" {...register("rememberMe")} />
          <Label htmlFor="remember-me">مرا به خاطر بسپار</Label>
        </div>
        <Link
          href="/forgot-password"
          className="text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          رمز عبور را فراموش کرده‌اید؟
        </Link>
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={isSubmitting}
        loadingLabel="در حال ورود…"
      >
        ورود
      </Button>
    </form>
  );
}
