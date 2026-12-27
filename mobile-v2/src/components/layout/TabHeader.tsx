import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TabHeaderProps {
  title: string;
  action?: ReactNode;
}

export const TabHeader = ({ title, action }: TabHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b border-slate-200 bg-white px-5 pb-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <View className="min-h-11 flex-row items-center justify-between gap-3">
        <Text
          accessibilityRole="header"
          className="shrink text-2xl font-extrabold tracking-tight text-slate-900"
        >
          {title}
        </Text>
        {action}
      </View>
    </View>
  );
};
