export const BASE_API_URL = (
  process.env.EXPO_PUBLIC_API_BASE_URL ?? ""
).replace(/\/+$/, "");

export const REQUEST_TIMEOUT_MS = 20_000;

export const REQUEST_METHODS = {
  GET: "GET",
  POST: "POST",
  PATCH: "PATCH",
  DELETE: "DELETE",
} as const;

export const endpoints = {
  auth: {
    register: "/auth/register",
    verify: "/auth/verify",
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    resendOtp: "/auth/resend-otp",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
  },
  users: {
    getAll: "/users",
    updateMe: "/users/me",
    deleteById: (id: string) => `/users/${id}`,
  },
  analytics: {
    admin: "/analytics/admin",
    me: "/analytics/me",
  },
  transactions: {
    admin: "/transaction/admin",
    base: "/transaction",
    byId: (id: string) => `/transaction/${id}`,
  },
};
