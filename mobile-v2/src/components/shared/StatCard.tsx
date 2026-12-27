import type { LucideIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { COLORS } from "@/constants";
import { Skeleton } from "./Skeleton";

export type StatCardVariant = "blue" | "emerald" | "rose" | "amber";

export interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variant?: StatCardVariant;
  isLoading?: boolean;
}

const variants: Record<StatCardVariant, { badge: string; icon: string }> = {
  blue: { badge: "bg-blue-50", icon: COLORS.primary },
  emerald: { badge: "bg-emerald-50", icon: COLORS.emerald600 },
  rose: { badge: "bg-rose-50", icon: COLORS.rose600 },
  amber: { badge: "bg-amber-50", icon: COLORS.amber600 },
};

export const StatCard = ({
  title,
  value,
  icon: Icon,
  variant = "blue",
  isLoading = false,
}: StatCardProps) => (
  <View
    accessible
    accessibilityLabel={`${title}: ${isLoading ? "loading" : value}`}
    className="flex-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4"
  >
    <View
      className={`h-10 w-10 items-center justify-center rounded-xl ${variants[variant].badge}`}
    >
      <Icon size={20} color={variants[variant].icon} />
    </View>
    <View className="gap-1">
      <Text className="text-sm text-slate-500" numberOfLines={1}>
        {title}
      </Text>
      {isLoading ? (
        <Skeleton className="h-7 w-20" />
      ) : (
        <Text
          className="text-xl font-extrabold tracking-tight text-slate-900"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {value}
        </Text>
      )}
    </View>
  </View>
);

/** Lays stat cards out two per row. */
export const StatGrid = ({ cards }: { cards: StatCardProps[] }) => (
  <View className="gap-3">
    {Array.from({ length: Math.ceil(cards.length / 2) }, (_, row) => (
      <View key={row} className="flex-row gap-3">
        {cards.slice(row * 2, row * 2 + 2).map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </View>
    ))}
  </View>
);
