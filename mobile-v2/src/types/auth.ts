import type { IApiService } from "./api";

export type AuthSession = IApiService["schemas"]["AuthSessionDataDto"];

/** Session data minus the tokens, which live in secure storage only */
export type AuthUser = Omit<AuthSession, "accessToken" | "refreshToken">;
