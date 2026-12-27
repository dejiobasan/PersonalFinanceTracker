import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { BASE_API_URL, REQUEST_TIMEOUT_MS, endpoints } from "@/constants";
import { refreshSession } from "@/services/session";
import { clearTokens, getTokens } from "@/services/token-storage";
import { sessionEnded } from "./slices/sessionActions";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_API_URL,
  // Auth is Bearer only; never let the native cookie jar take part
  credentials: "omit",
  timeout: REQUEST_TIMEOUT_MS,
  prepareHeaders: (headers) => {
    const { accessToken } = getTokens();
    if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
    return headers;
  },
});

// A 401 from these is a real auth failure, not an expired access token
const PUBLIC_PATHS: string[] = [
  endpoints.auth.register,
  endpoints.auth.verify,
  endpoints.auth.login,
  endpoints.auth.logout,
  endpoints.auth.resendOtp,
  endpoints.auth.forgotPassword,
  endpoints.auth.resetPassword,
];

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const sentWith = getTokens();
  const result = await rawBaseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  if (result.error?.status !== 401 || PUBLIC_PATHS.includes(url)) return result;

  const current = getTokens();

  // The session changed (logout or account switch) while this was in flight
  if (current.refreshToken !== sentWith.refreshToken) return result;

  // Another request already refreshed the access token: just retry
  if (current.accessToken !== sentWith.accessToken) {
    return rawBaseQuery(args, api, extraOptions);
  }

  const refresh = await refreshSession();

  if (refresh.status === "refreshed") {
    return rawBaseQuery(args, api, extraOptions);
  }
  if (refresh.status === "unavailable") {
    return {
      error: { status: "FETCH_ERROR", error: "Could not refresh the session" },
    };
  }

  if (getTokens().refreshToken === sentWith.refreshToken) {
    await clearTokens();
    api.dispatch(sessionEnded());
  }
  return result;
};
