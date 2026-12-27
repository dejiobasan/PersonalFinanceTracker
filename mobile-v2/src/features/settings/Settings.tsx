import Constants from "expo-constants";
import { type Href, useRouter } from "expo-router";
import {
  ChevronRight,
  KeyRound,
  LogOut,
  type LucideIcon,
  User,
} from "lucide-react-native";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { Avatar, Button, TabHeader } from "@/components";
import { COLORS } from "@/constants";
import { useLogout } from "@/hooks";
import { selectAuthUser, useAppSelector } from "@/store";

const LINKS: { label: string; icon: LucideIcon; href: Href }[] = [
  { label: "Profile", icon: User, href: "/settings/profile" },
  {
    label: "Change password",
    icon: KeyRound,
    href: "/settings/change-password",
  },
];

export const Settings = () => {
  const router = useRouter();
  const user = useAppSelector(selectAuthUser);
  const logout = useLogout();

  const confirmLogout = () =>
    Alert.alert("Log out?", "You'll need to sign in again on this device.", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => void logout() },
    ]);

  return (
    <View className="flex-1 bg-slate-50">
      <TabHeader title="Settings" />
      <ScrollView contentContainerClassName="gap-6 p-5">
        <View className="flex-row items-center gap-4">
          <Avatar name={user?.name} uri={user?.userImage} size={64} />
          <View className="flex-1">
            <Text
              className="text-lg font-bold text-slate-900"
              numberOfLines={1}
            >
              {user?.name}
            </Text>
            <Text className="text-sm text-slate-500" numberOfLines={1}>
              {user?.email}
            </Text>
          </View>
        </View>

        <View className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {LINKS.map(({ label, icon: Icon, href }, index) => (
            <Pressable
              key={label}
              onPress={() => router.push(href)}
              accessibilityRole="button"
              className={`min-h-14 flex-row items-center gap-3 px-4 active:bg-slate-50 ${index > 0 ? "border-t border-slate-200" : ""}`}
            >
              <Icon size={20} color={COLORS.slate500} />
              <Text className="flex-1 text-base font-medium text-slate-900">
                {label}
              </Text>
              <ChevronRight size={18} color={COLORS.slate400} />
            </Pressable>
          ))}
        </View>

        <Button
          variant="dangerOutline"
          leftIcon={LogOut}
          onPress={confirmLogout}
          testID="logout"
        >
          Log Out
        </Button>
        <Text className="text-center text-sm text-slate-500">
          Version {Constants.expoConfig?.version}
        </Text>
      </ScrollView>
    </View>
  );
};
