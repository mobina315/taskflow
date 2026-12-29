"use client";

import { useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { Button, FormField, Input, Notice } from "@taskflow/ui";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import { useAuthForm } from "../../hooks/useAuthForm";
import {
  employeeRegisterSchema,
  type EmployeeRegisterValues,
} from "../../schemas/auth";
import { authService } from "../../services/authService";
import type { InvitationSummary } from "../../types/auth";
import { AUTHENTICATED_HOME } from "../../utils/redirect";
import { PasswordInput } from "../ui/PasswordInput";

export function EmployeeRegisterForm({
  token,
  invitation,
}: {
  token: string;
  invitation: InvitationSummary;
}) {
  const router = useRouter();
  const {
    register,
    formState: { errors, isSubmitting },
    submit,
    serverError,
  } = useAuthForm<EmployeeRegisterValues>({
    schema: employeeRegisterSchema,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: invitation.email,
      password: "",
      confirmPassword: "",
    },
    onSubmit: async ({ firstName, lastName, email, password }) => {
      await authService.registerEmployee({
        token,
        firstName,
        lastName,
        email,
        password,
      });
      router.replace(AUTHENTICATED_HOME);
    },
  });

  return (
    <form className={formStyles.form} onSubmit={submit} noValidate>
      {serverError && (
        <Notice tone="danger" icon={<CircleAlert size={16} aria-hidden />}>
          {serverError.message}
        </Notice>
      )}
      <div className={formStyles.fields}>
        <FormField label="نام" error={errors.firstName?.message}>
          <Input autoComplete="given-name" dir="auto" {...register("firstName")} />
        </FormField>
        <FormField label="نام خانوادگی" error={errors.lastName?.message}>
          <Input autoComplete="family-name" dir="auto" {...register("lastName")} />
        </FormField>
      </div>
      <FormField
        label="ایمیل"
        hint="ایمیل به دعوت‌نامه پیوند خورده و قابل تغییر نیست."
        error={errors.email?.message}
      >
        <Input
          type="email"
          dir="ltr"
          readOnly
          aria-readonly="true"
          className="bg-disabled text-secondary-text"
          {...register("email")}
        />
      </FormField>
      <FormField
        label="رمز عبور"
        hint="حداقل ۸ کاراکتر، شامل حرف و عدد."
        error={errors.password?.message}
      >
        <PasswordInput
          autoComplete="new-password"
          placeholder="••••••••"
          {...register("password")}
        />
      </FormField>
      <FormField label="تکرار رمز عبور" error={errors.confirmPassword?.message}>
        <PasswordInput
          autoComplete="new-password"
          placeholder="••••••••"
          {...register("confirmPassword")}
        />
      </FormField>
      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={isSubmitting}
        loadingLabel="در حال ساخت حساب…"
      >
        ساخت حساب و عضویت در سازمان
      </Button>
    </form>
  );
}
