import * as SecureStore from "expo-secure-store";

interface Tokens {
  accessToken: string | null;
  refreshToken: string | null;
}

const REFRESH_KEY = "refresh_token";

// The access token lives 15 minutes, so it is only ever held in memory.
let tokens: Tokens = { accessToken: null, refreshToken: null };

export const getTokens = (): Readonly<Tokens> => tokens;

export const loadTokens = async () => {
  tokens = {
    accessToken: null,
    refreshToken: await SecureStore.getItemAsync(REFRESH_KEY),
  };
  return tokens;
};

export const saveTokens = async (accessToken: string, refreshToken: string) => {
  const isNewRefreshToken = refreshToken !== tokens.refreshToken;
  tokens = { accessToken, refreshToken };
  if (isNewRefreshToken) {
    await SecureStore.setItemAsync(REFRESH_KEY, refreshToken);
  }
};

export const clearTokens = async () => {
  tokens = { accessToken: null, refreshToken: null };
  await SecureStore.deleteItemAsync(REFRESH_KEY);
};
