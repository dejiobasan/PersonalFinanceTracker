import { BASE_API_URL, REQUEST_TIMEOUT_MS, endpoints } from "@/constants";
import type { AuthSession } from "@/types";
import { getTokens, saveTokens } from "./token-storage";

export type RefreshResult =
  | { status: "refreshed"; session: AuthSession }
  /** The server rejected the refresh token: the user must sign in again */
  | { status: "expired" }
  /** Offline or server error: the session may still be valid */
  | { status: "unavailable" };

const requestRefresh = async (): Promise<RefreshResult> => {
  const { refreshToken } = getTokens();
  if (!refreshToken) return { status: "expired" };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE_API_URL}${endpoints.auth.refresh}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      credentials: "omit",
      signal: controller.signal,
    });
    if (response.status === 401) return { status: "expired" };
    if (!response.ok) return { status: "unavailable" };

    const { data } = (await response.json()) as { data: AuthSession };

    // The user logged out (or switched account) while this was in flight
    if (getTokens().refreshToken !== refreshToken) return { status: "expired" };

    await saveTokens(data.accessToken, data.refreshToken);
    return { status: "refreshed", session: data };
  } catch {
    return { status: "unavailable" };
  } finally {
    clearTimeout(timeout);
  }
};

let refreshPromise: Promise<RefreshResult> | null = null;

/** Single-flight refresh: concurrent 401s share one request. */
export const refreshSession = (): Promise<RefreshResult> => {
  refreshPromise ??= requestRefresh().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
};
