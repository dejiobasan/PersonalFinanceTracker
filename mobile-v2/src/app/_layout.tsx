import "../../global.css";

import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";
import { AnimatedSplash } from "@/components";
import { OfflineScreen } from "@/features/auth/OfflineScreen";
import { useRestoreSession } from "@/hooks";
import { selectSessionStatus, store, useAppSelector } from "@/store";

void SplashScreen.preventAutoHideAsync();

const RootNavigator = () => {
  const restoreSession = useRestoreSession();
  const status = useAppSelector(selectSessionStatus);
  const insets = useSafeAreaInsets();
  const isSignedIn = status === "authenticated";

  return (
    <View className="flex-1 bg-slate-50">
      <StatusBar style="auto" />
      {status === "offline" && <OfflineScreen onRetry={restoreSession} />}
      {(isSignedIn || status === "unauthenticated") && (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          {/* Name the destination: the default fallback is the blank index route */}
          <Stack.Protected guard={isSignedIn} redirectTo="(auth)">
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Protected guard={!isSignedIn} redirectTo="(app)">
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      )}
      <AnimatedSplash isReady={status !== "loading"} />
      <Toast topOffset={insets.top + 8} />
    </View>
  );
};

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
