"use client";

import Link from "next/link";
import { CircleAlert, Clock, Info, WifiOff } from "lucide-react";
import { Button } from "@taskflow/ui";
import type { InvitationViewState } from "../../hooks/useInvitation";
import { StatusPanel } from "./StatusPanel";

export type InvitationProblem = Exclude<
  InvitationViewState["status"],
  "loading" | "valid"
>;

const views = {
  expired: {
    tone: "warning" as const,
    icon: <Clock size={16} aria-hidden />,
    title: "مهلت دعوت‌نامه گذشته است",
    text: "از مدیر سازمان بخواهید دعوت‌نامه تازه‌ای برای شما بفرستد.",
  },
  invalid: {
    tone: "danger" as const,
    icon: <CircleAlert size={16} aria-hidden />,
    title: "دعوت‌نامه معتبر نیست",
    text: "نشانی دعوت‌نامه را بررسی کنید یا از مدیر سازمان بخواهید دوباره شما را دعوت کند.",
  },
  already_accepted: {
    tone: "info" as const,
    icon: <Info size={16} aria-hidden />,
    title: "این دعوت‌نامه قبلاً پذیرفته شده است",
    text: "اگر حساب شما ساخته شده، از صفحه ورود وارد شوید.",
  },
  network_error: {
    tone: "danger" as const,
    icon: <WifiOff size={16} aria-hidden />,
    title: "ارتباط با سرور برقرار نشد",
    text: "اتصال خود را بررسی کنید و دوباره تلاش کنید.",
  },
};

export function InvitationState({
  status,
  onRetry,
}: {
  status: InvitationProblem;
  onRetry?: () => void;
}) {
  const view = views[status];
  return (
    <StatusPanel
      tone={view.tone}
      icon={view.icon}
      title={view.title}
      actions={
        <>
          {status === "network_error" && onRetry && (
            <Button onClick={onRetry}>تلاش دوباره</Button>
          )}
          {status !== "network_error" && (
            <Button asChild variant="outline">
              <Link href="/login">رفتن به صفحه ورود</Link>
            </Button>
          )}
        </>
      }
    >
      {view.text}
    </StatusPanel>
  );
}
