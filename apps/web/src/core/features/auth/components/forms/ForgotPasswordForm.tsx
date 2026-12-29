"use client";

import { CircleAlert } from "lucide-react";
import { Button, FormField, Input, Notice } from "@taskflow/ui";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import { useAuthForm } from "../../hooks/useAuthForm";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../../schemas/auth";
import { authService } from "../../services/authService";

export function ForgotPasswordForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    formState: { errors, isSubmitting },
    submit,
    serverError,
  } = useAuthForm<ForgotPasswordValues>({
    schema: forgotPasswordSchema,
    defaultValues: { email: "" },
    onSubmit: async ({ email }) => {
      await authService.requestPasswordReset({ email });
      onSuccess();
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
      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={isSubmitting}
        loadingLabel="در حال ارسال…"
      >
        ارسال پیوند بازنشانی
      </Button>
    </form>
  );
}
