import type { LucideIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { COLORS } from "@/constants";
import { Button } from "./Button";

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: { label: string; onPress: () => void };
}

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) => (
  <View className="items-center gap-4 px-8 py-12">
    <View className="h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
      <Icon size={26} color={COLORS.primary} />
    </View>
    <View className="gap-1">
      <Text className="text-center text-base font-bold text-slate-900">
        {title}
      </Text>
      <Text className="text-center text-sm leading-5 text-slate-500">
        {description}
      </Text>
    </View>
    {action && (
      <Button size="sm" onPress={action.onPress}>
        {action.label}
      </Button>
    )}
  </View>
);
