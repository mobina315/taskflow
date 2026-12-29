import "@taskflow/design-system/font.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow — مدیریت پروژه و وظایف تیم",
  description:
    "TaskFlow پروژه‌ها، وظایف و همکاری روزمره تیم شما را در یک فضای مشترک جمع می‌کند.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
