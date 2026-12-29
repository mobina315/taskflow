import type { AuthErrorCode } from "../services/authError";

const messages: Record<AuthErrorCode, string> = {
  INVALID_CREDENTIALS: "ایمیل یا رمز عبور نادرست است.",
  INVITATION_INVALID: "این دعوت‌نامه معتبر نیست.",
  INVITATION_EXPIRED:
    "مهلت این دعوت‌نامه به پایان رسیده است. از مدیر سازمان بخواهید دعوت تازه‌ای بفرستد.",
  INVITATION_ALREADY_ACCEPTED: "این دعوت‌نامه قبلاً پذیرفته شده است.",
  EMAIL_MISMATCH: "ایمیل واردشده با ایمیل دعوت‌نامه مطابقت ندارد.",
  EMAIL_IN_USE: "این ایمیل قبلاً در سامانه ثبت شده است.",
  RESET_TOKEN_INVALID: "پیوند بازنشانی رمز عبور معتبر نیست.",
  RESET_TOKEN_EXPIRED:
    "مهلت بازنشانی رمز عبور به پایان رسیده است. دوباره درخواست بازنشانی بفرستید.",
  NETWORK_ERROR:
    "ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید و دوباره تلاش کنید.",
  UNKNOWN: "خطایی رخ داد. دوباره تلاش کنید.",
};

export function authErrorMessage(code: AuthErrorCode): string {
  return messages[code];
}
