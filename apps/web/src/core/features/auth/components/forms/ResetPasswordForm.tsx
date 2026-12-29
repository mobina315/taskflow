"use client";

import { CircleAlert } from "lucide-react";
import { Button, FormField, Notice } from "@taskflow/ui";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import {
  useAuthForm,
  type AuthFormError,
} from "../../hooks/useAuthForm";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "../../schemas/auth";
import type { AuthErrorCode } from "../../services/authError";
import { authService } from "../../services/authService";
import { PasswordInput } from "../ui/PasswordInput";

export type ResetTokenErrorCode = Extract<
  AuthErrorCode,
  "RESET_TOKEN_INVALID" | "RESET_TOKEN_EXPIRED"
>;

export function ResetPasswordForm({
  token,
  onSuccess,
  onTokenError,
}: {
  token: string;
  onSuccess: () => void;
  onTokenError: (code: ResetTokenErrorCode) => void;
}) {
  const {
    register,
    formState: { errors, isSubmitting },
    submit,
    serverError,
  } = useAuthForm<ResetPasswordValues>({
    schema: resetPasswordSchema,
    defaultValues: { password: "", confirmPassword: "" },
    onSubmit: async ({ password }) => {
      await authService.resetPassword({ token, password });
      onSuccess();
    },
    onError: (error: AuthFormError) => {
      if (
        error.code === "RESET_TOKEN_INVALID" ||
        error.code === "RESET_TOKEN_EXPIRED"
      ) {
        onTokenError(error.code);
        return true;
      }
      return false;
    },
  });

  return (
    <form className={formStyles.form} onSubmit={submit} noValidate>
      {serverError && (
        <Notice tone="danger" icon={<CircleAlert size={16} aria-hidden />}>
          {serverError.message}
        </Notice>
      )}
      <FormField
        label="رمز عبور تازه"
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
        loadingLabel="در حال ذخیره رمز عبور…"
      >
        ذخیره رمز عبور تازه
      </Button>
    </form>
  );
}
