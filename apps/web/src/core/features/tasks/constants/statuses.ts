export const statuses = {
  doing: { label: "در حال انجام", tone: "info" },
  review: { label: "در انتظار بازبینی", tone: "warning" },
  done: { label: "تکمیل‌شده", tone: "success" },
} as const;

export type Status = keyof typeof statuses;
export const statusKeys = Object.keys(statuses) as Status[];
