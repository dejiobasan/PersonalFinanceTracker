import { Tabs } from "expo-router";
import {
  ArrowLeftRight,
  LayoutDashboard,
  type LucideIcon,
  Settings,
  ShieldCheck,
} from "lucide-react-native";
import type { ColorValue } from "react-native";
import { COLORS } from "@/constants";
import { selectIsAdmin, useAppSelector } from "@/store";

// Where the router lands when it enters the tabs without a URL, e.g. on sign-in
export const unstable_settings = { anchor: "dashboard" };

const tab = (title: string, Icon: LucideIcon) => ({
  title,
  tabBarButtonTestID: `tab-${title.toLowerCase()}`,
  tabBarIcon: ({ color, size }: { color: ColorValue; size: number }) => (
    <Icon color={color as string} size={size} />
  ),
});

export default function TabsLayout() {
  const isAdmin = useAppSelector(selectIsAdmin);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.slate500,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={tab("Dashboard", LayoutDashboard)}
      />
      <Tabs.Screen
        name="transactions"
        options={tab("Transactions", ArrowLeftRight)}
      />
      <Tabs.Protected guard={isAdmin}>
        <Tabs.Screen name="admin" options={tab("Admin", ShieldCheck)} />
      </Tabs.Protected>
      <Tabs.Screen name="settings" options={tab("Settings", Settings)} />
    </Tabs>
  );
}
