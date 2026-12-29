import type { ReactNode } from "react";
import { Card, Heading, Skeleton, Spinner, Text } from "@taskflow/ui";

export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Card className="w-full px-6 py-7 sm:px-8 sm:py-8">
      <div className="mb-6 grid gap-2">
        <Heading level={1} size="2xl" className="text-balance">
          {title}
        </Heading>
        {description && (
          <Text as="p" tone="muted">
            {description}
          </Text>
        )}
      </div>
      {children}
      {footer && (
        <div className="mt-6 border-t border-border pt-4 text-sm text-secondary-text">
          {footer}
        </div>
      )}
    </Card>
  );
}

export function AuthCardSkeleton() {
  return (
    <Card className="w-full px-6 py-7 sm:px-8 sm:py-8" aria-busy="true">
      <div className="mb-6 grid gap-3">
        <Skeleton className="h-7 w-1/2" />
        <Skeleton className="w-3/4" />
      </div>
      <div className="grid gap-4">
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
      </div>
      <Spinner label="در حال بارگذاری" className="mt-6 text-brand" />
    </Card>
  );
}
