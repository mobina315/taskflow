"use client";

import {
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Spinner } from "@taskflow/ui";
import { getAuthAdapterMode } from "../../services/authService";
import { readMockSession } from "../../services/authSession";

const subscribe = () => () => {};

function hasClientSession() {
  return getAuthAdapterMode() === "api" || readMockSession() !== null;
}

/**
 * Client-side gate for the protected application area. The proxy also
 * redirects requests without a session cookie before this renders; this
 * check covers client-side navigation and the mock adapter's identity.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const allowed = useSyncExternalStore(subscribe, hasClientSession, () => false);

  useEffect(() => {
    if (allowed) return;
    const next = pathname && pathname !== "/" ? pathname : undefined;
    router.replace(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  }, [allowed, pathname, router]);

  if (!allowed) {
    return (
      <div className="grid min-h-dvh place-items-center bg-bg">
        <Spinner
          size="lg"
          label="در حال بررسی حساب کاربری"
          className="text-brand"
        />
      </div>
    );
  }

  return <>{children}</>;
}
