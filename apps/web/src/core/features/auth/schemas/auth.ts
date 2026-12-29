import { z } from "zod";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_PATTERN = /(?=.*[A-Za-z])(?=.*[0-9۰-۹])/;
const WEBSITE_PATTERN = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i;
const PASSWORD_MISMATCH = "تکرار رمز عبور با رمز عبور مطابقت ندارد.";

const emailField = z
  .string()
  .trim()
  .min(1, "ایمیل را وارد کنید.")
  .max(254, "ایمیل طولانی است.")
  .regex(EMAIL_PATTERN, "فرمت ایمیل معتبر نیست.");

const passwordField = z
  .string()
  .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد.")
  .max(128, "رمز عبور نباید بیشتر از ۱۲۸ کاراکتر باشد.")
  .regex(PASSWORD_PATTERN, "رمز عبور باید شامل حرف و عدد باشد.");

const confirmPasswordField = z
  .string()
  .min(1, "تکرار رمز عبور را وارد کنید.");

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} را وارد کنید.`)
    .max(60, `${label} نباید بیشتر از ۶۰ کاراکتر باشد.`);

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "رمز عبور را وارد کنید."),
  rememberMe: z.boolean(),
});

export const employeeRegisterSchema = z
  .object({
    firstName: nameField("نام"),
    lastName: nameField("نام خانوادگی"),
    email: emailField,
    password: passwordField,
    confirmPassword: confirmPasswordField,
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: PASSWORD_MISMATCH,
  });

export const createOrganizationSchema = z
  .object({
    organizationName: z
      .string()
      .trim()
      .min(1, "نام سازمان را وارد کنید.")
      .max(100, "نام سازمان نباید بیشتر از ۱۰۰ کاراکتر باشد."),
    organizationWebsite: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || WEBSITE_PATTERN.test(value),
        "نشانی وب‌سایت معتبر نیست.",
      ),
    firstName: nameField("نام"),
    lastName: nameField("نام خانوادگی"),
    workEmail: emailField,
    password: passwordField,
    confirmPassword: confirmPasswordField,
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: PASSWORD_MISMATCH,
  });

export const forgotPasswordSchema = z.object({
  email: emailField,
});

export const resetPasswordSchema = z
  .object({
    password: passwordField,
    confirmPassword: confirmPasswordField,
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: PASSWORD_MISMATCH,
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type EmployeeRegisterValues = z.infer<typeof employeeRegisterSchema>;
export type CreateOrganizationValues = z.infer<
  typeof createOrganizationSchema
>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
