import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Resolver,
} from "react-hook-form";
import type { z } from "zod";
import { AuthError, type AuthErrorCode } from "../services/authError";
import { authErrorMessage } from "../utils/authErrorMessage";

export interface AuthFormError {
  code: AuthErrorCode;
  message: string;
}

export function toAuthFormError(error: unknown): AuthFormError {
  if (error instanceof AuthError) {
    return { code: error.code, message: authErrorMessage(error.code) };
  }
  return { code: "UNKNOWN", message: authErrorMessage("UNKNOWN") };
}

interface UseAuthFormOptions<TValues extends FieldValues> {
  schema: z.ZodType<TValues, TValues>;
  defaultValues: DefaultValues<TValues>;
  onSubmit: (values: TValues) => Promise<void>;
  /** Return true when the error was handled by the caller. */
  onError?: (error: AuthFormError) => boolean | void;
}

export function useAuthForm<TValues extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  onError,
}: UseAuthFormOptions<TValues>) {
  const form = useForm<TValues>({
    resolver: zodResolver(schema) as unknown as Resolver<TValues>,
    defaultValues,
    mode: "onTouched",
  });
  const [serverError, setServerError] = useState<AuthFormError>();

  const submit = form.handleSubmit(async (values) => {
    setServerError(undefined);
    try {
      await onSubmit(values);
    } catch (error) {
      const formError = toAuthFormError(error);
      if (onError?.(formError) === true) return;
      setServerError(formError);
    }
  });

  return { ...form, submit, serverError };
}
