import { useCallback, useEffect } from "react";
import { refreshSession } from "@/services/session";
import { clearTokens, loadTokens } from "@/services/token-storage";
import { setAuthUser, setSessionStatus, useAppDispatch } from "@/store";

/** Restores the saved session on launch. Returns a retry for offline starts. */
export const useRestoreSession = () => {
  const dispatch = useAppDispatch();

  const restore = useCallback(async () => {
    try {
      const { refreshToken } = await loadTokens();
      if (!refreshToken) {
        dispatch(setSessionStatus("unauthenticated"));
        return;
      }

      const result = await refreshSession();
      if (result.status === "refreshed") {
        dispatch(setAuthUser(result.session));
      } else if (result.status === "unavailable") {
        dispatch(setSessionStatus("offline"));
      } else {
        await clearTokens();
        dispatch(setSessionStatus("unauthenticated"));
      }
    } catch {
      // Secure storage can be unreadable, e.g. after restoring a backup
      dispatch(setSessionStatus("unauthenticated"));
    }
  }, [dispatch]);

  useEffect(() => {
    void restore();
  }, [restore]);

  return restore;
};
