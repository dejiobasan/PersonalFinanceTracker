import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { Role } from "@/enums";
import type { AuthSession, AuthUser } from "@/types";
import type { RootState } from "../store";
import { sessionEnded } from "./sessionActions";

export type VerificationType = "email_verification" | "forgot_password";

export type SessionStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  /** A saved session exists but the server couldn't be reached to restore it */
  | "offline";

interface UserVerification {
  email: string | null;
  type: VerificationType;
  otp: string | null;
}

interface AuthState {
  status: SessionStatus;
  user: AuthUser | null;
  userVerification: UserVerification;
}

const initialState: AuthState = {
  status: "loading",
  user: null,
  userVerification: { email: null, type: "email_verification", otp: null },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: {
      reducer: (state, action: PayloadAction<AuthUser>) => {
        state.user = action.payload;
        state.status = "authenticated";
      },
      // Accepts the full session but never lets tokens into Redux
      prepare: (
        session: AuthUser &
          Partial<Pick<AuthSession, "accessToken" | "refreshToken">>,
      ) => {
        const { accessToken, refreshToken, ...user } = session;
        return { payload: user };
      },
    },
    setSessionStatus: (
      state,
      action: PayloadAction<Exclude<SessionStatus, "authenticated">>,
    ) => {
      state.status = action.payload;
    },
    setUserVerification: (
      state,
      action: PayloadAction<{ email: string; type: VerificationType }>,
    ) => {
      state.userVerification = { ...action.payload, otp: null };
    },
    setUserVerificationOtp: (state, action: PayloadAction<string>) => {
      state.userVerification.otp = action.payload;
    },
    clearUserVerification: (state) => {
      state.userVerification = initialState.userVerification;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(sessionEnded, () => ({
      ...initialState,
      status: "unauthenticated" as const,
    }));
  },
});

export const {
  setAuthUser,
  setSessionStatus,
  setUserVerification,
  setUserVerificationOtp,
  clearUserVerification,
} = authSlice.actions;

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectSessionStatus = (state: RootState) => state.auth.status;
export const selectIsAdmin = (state: RootState) =>
  state.auth.user?.role === Role.ADMIN;
export const selectUserVerification = (state: RootState) =>
  state.auth.userVerification;

export default authSlice.reducer;
