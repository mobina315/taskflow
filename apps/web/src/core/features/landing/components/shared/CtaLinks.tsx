import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@taskflow/ui";
import type { CtaLink } from "../../types/landing.types";

export function CtaLinks({
  primary,
  secondary,
  primaryVariant = "primary",
  align = "start",
}: {
  primary: CtaLink;
  secondary?: CtaLink;
  primaryVariant?: "primary" | "secondary";
  align?: "start" | "center";
}) {
  return (
    <div
      className={
        align === "center"
          ? "flex flex-wrap justify-center gap-3"
          : "flex flex-wrap items-center gap-3"
      }
    >
      <Button asChild size="lg" variant={primaryVariant}>
        <Link href={primary.href}>
          {primary.label}
          <ArrowLeft size={18} aria-hidden />
        </Link>
      </Button>
      {secondary && (
        <Button asChild size="lg" variant="outline">
          <Link href={secondary.href}>{secondary.label}</Link>
        </Button>
      )}
    </div>
  );
}
