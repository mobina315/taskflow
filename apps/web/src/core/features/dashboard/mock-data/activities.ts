import type { Activity } from "../types/activity";

export const initialActivities: Activity[] = [
  {
    id: 3,
    actor: "سارا",
    message: "یک وظیفه را تکمیل کرد.",
    time: "۱۰ دقیقه پیش",
    mark: "done",
  },
  {
    id: 2,
    actor: "علی",
    message: "وظیفه‌ای را برای بازبینی ارسال کرد.",
    time: "۴۵ دقیقه پیش",
    mark: "review",
  },
  {
    id: 1,
    actor: "مدیر پروژه",
    message: "وظیفه جدیدی ایجاد کرد.",
    time: "۲ ساعت پیش",
    mark: "add",
  },
];
