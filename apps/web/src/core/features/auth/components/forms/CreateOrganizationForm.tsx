"use client";

import { CircleAlert } from "lucide-react";
import {
  Button,
  FormField,
  Heading,
  Input,
  Notice,
  Separator,
} from "@taskflow/ui";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import { useAuthForm } from "../../hooks/useAuthForm";
import {
  createOrganizationSchema,
  type CreateOrganizationValues,
} from "../../schemas/auth";
import { authService } from "../../services/authService";
import type { CreateOrganizationResult } from "../../types/auth";
import { PasswordInput } from "../ui/PasswordInput";

export function CreateOrganizationForm({
  onSuccess,
}: {
  onSuccess: (result: CreateOrganizationResult) => void;
}) {
  const {
    register,
    formState: { errors, isSubmitting },
    submit,
    serverError,
  } = useAuthForm<CreateOrganizationValues>({
    schema: createOrganizationSchema,
    defaultValues: {
      organizationName: "",
      organizationWebsite: "",
      firstName: "",
      lastName: "",
      workEmail: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (values) => {
      const result = await authService.createOrganization({
        firstName: values.firstName,
        lastName: values.lastName,
        workEmail: values.workEmail,
        password: values.password,
        organizationName: values.organizationName,
        organizationWebsite: values.organizationWebsite || undefined,
      });
      onSuccess(result);
    },
  });

  return (
    <form className={formStyles.form} onSubmit={submit} noValidate>
      {serverError && (
        <Notice tone="danger" icon={<CircleAlert size={16} aria-hidden />}>
          {serverError.message}
        </Notice>
      )}

      <Heading level={2} size="sm">
        اطلاعات سازمان
      </Heading>
      <FormField
        label="نام سازمان"
        error={errors.organizationName?.message}
      >
        <Input
          autoComplete="organization"
          dir="auto"
          {...register("organizationName")}
        />
      </FormField>
      <FormField
        label="وب‌سایت سازمان (اختیاری)"
        error={errors.organizationWebsite?.message}
      >
        <Input
          type="url"
          dir="ltr"
          inputMode="url"
          placeholder="https://example.com"
          autoComplete="url"
          {...register("organizationWebsite")}
        />
      </FormField>

      <Separator />

      <Heading level={2} size="sm">
        حساب مدیر سازمان
      </Heading>
      <div className={formStyles.fields}>
        <FormField label="نام" error={errors.firstName?.message}>
          <Input autoComplete="given-name" dir="auto" {...register("firstName")} />
        </FormField>
        <FormField label="نام خانوادگی" error={errors.lastName?.message}>
          <Input autoComplete="family-name" dir="auto" {...register("lastName")} />
        </FormField>
      </div>
      <FormField label="ایمیل کاری" error={errors.workEmail?.message}>
        <Input
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder="name@company.com"
          {...register("workEmail")}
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
        loadingLabel="در حال ایجاد سازمان…"
      >
        ساخت سازمان
      </Button>
    </form>
  );
}
