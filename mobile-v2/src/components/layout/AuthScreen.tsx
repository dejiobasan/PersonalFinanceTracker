import { type Href, useRouter } from "expo-router";
import { ArrowLeft, Wallet } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "@/constants";
import { BrandBackground } from "./BrandBackground";
import { Screen } from "./Screen";

interface AuthScreenProps {
  title: string;
  subtitle: ReactNode;
  /** Shows a back button; used when there is no history to go back to */
  backTo?: Href;
  children: ReactNode;
}

export const AuthScreen = ({
  title,
  subtitle,
  backTo,
  children,
}: AuthScreenProps) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Screen
      contentClassName="grow"
      contentInsetAdjustmentBehavior="never"
      bounces={false}
    >
      <View
        className="overflow-hidden bg-blue-600 px-5 pb-14"
        style={{ paddingTop: insets.top + 16 }}
      >
        <BrandBackground />
        <View className="h-11 flex-row items-center gap-3">
          {backTo ? (
            <Pressable
              onPress={() =>
                router.canGoBack() ? router.back() : router.replace(backTo)
              }
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={8}
              className="h-11 w-11 items-center justify-center rounded-xl bg-blue-900/40 active:bg-blue-900/60"
            >
              <ArrowLeft size={22} color={COLORS.white} />
            </Pressable>
          ) : (
            <View className="h-11 w-11 items-center justify-center rounded-xl bg-blue-900/40">
              <Wallet size={22} color={COLORS.white} />
            </View>
          )}
          <Text className="text-xl font-bold tracking-tight text-white">
            FinanceTracker
          </Text>
        </View>
      </View>

      <View
        className="-mt-7 grow gap-6 rounded-t-3xl bg-slate-50 px-5 pt-8"
        style={{ paddingBottom: insets.bottom + 24 }}
      >
        <View className="gap-2">
          <Text
            accessibilityRole="header"
            className="text-3xl font-extrabold tracking-tight text-slate-900"
          >
            {title}
          </Text>
          <Text className="text-base text-slate-500">{subtitle}</Text>
        </View>
        {children}
      </View>
    </Screen>
  );
};
