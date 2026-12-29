import { useEffect, useState } from "react";
import { isAuthError } from "../services/authError";
import { authService } from "../services/authService";
import type { InvitationSummary } from "../types/auth";

export type InvitationViewState =
  | { status: "loading" }
  | { status: "valid"; invitation: InvitationSummary }
  | { status: "expired" }
  | { status: "invalid" }
  | { status: "already_accepted" }
  | { status: "network_error" };

export function useInvitation(token: string | undefined) {
  const [state, setState] = useState<InvitationViewState>(() =>
    token ? { status: "loading" } : { status: "invalid" },
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token) return;
    let active = true;

    authService
      .getInvitation(token)
      .then((result) => {
        if (!active) return;
        setState(
          result.status === "valid"
            ? { status: "valid", invitation: result.invitation }
            : { status: result.status },
        );
      })
      .catch((error: unknown) => {
        if (!active) return;
        setState({
          status:
            isAuthError(error) && error.code === "NETWORK_ERROR"
              ? "network_error"
              : "invalid",
        });
      });

    return () => {
      active = false;
    };
  }, [token, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  }

  return { ...state, retry };
}
