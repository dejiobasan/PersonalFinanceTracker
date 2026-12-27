import { saveTokens } from "@/services/token-storage";
import { setAuthUser, useAppDispatch } from "@/store";
import type { AuthSession } from "@/types";

export const useSignIn = () => {
  const dispatch = useAppDispatch();

  return async (session: AuthSession) => {
    await saveTokens(session.accessToken, session.refreshToken);
    dispatch(setAuthUser(session));
  };
};
