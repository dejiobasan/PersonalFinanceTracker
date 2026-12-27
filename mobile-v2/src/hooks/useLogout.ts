import { useLogoutUserMutation } from "@/services";
import { clearTokens } from "@/services/token-storage";
import { sessionEnded, useAppDispatch } from "@/store";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const [logoutUser] = useLogoutUserMutation();

  return async () => {
    // Tokens aren't tracked server-side, so signing out never waits on, or
    // fails because of, the network.
    void logoutUser();
    await clearTokens();
    dispatch(sessionEnded());
  };
};
