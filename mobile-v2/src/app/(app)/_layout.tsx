import { Stack } from "expo-router";
import { COLORS } from "@/constants";
import { selectIsAdmin, useAppSelector } from "@/store";

export const unstable_settings = { anchor: "(tabs)" };

export default function AppLayout() {
  const isAdmin = useAppSelector(selectIsAdmin);

  return (
    <Stack
      screenOptions={{
        headerTintColor: COLORS.primary,
        headerTitleStyle: { color: COLORS.slate900 },
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="transaction-form"
        options={{
          presentation: "modal",
          headerShown: false,
        }}
      />
      <Stack.Screen name="settings/profile" options={{ title: "Profile" }} />
      <Stack.Screen
        name="settings/change-password"
        options={{ title: "Change password" }}
      />
      <Stack.Protected guard={isAdmin}>
        <Stack.Screen name="admin/users" options={{ title: "Users" }} />
        <Stack.Screen
          name="admin/transactions"
          options={{ title: "All transactions" }}
        />
      </Stack.Protected>
    </Stack>
  );
}
