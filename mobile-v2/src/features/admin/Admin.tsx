import { type Href, useRouter } from "expo-router";
import {
  ArrowLeftRight,
  ChevronRight,
  type LucideIcon,
  Receipt,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react-native";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { FormError, StatCard, StatGrid, TabHeader } from "@/components";
import { COLORS } from "@/constants";
import { useRefresh } from "@/hooks";
import { useGetAdminAnalyticsQuery } from "@/services";
import { formatAsMoney, getErrorMessage } from "@/utils";

const LINKS: {
  label: string;
  description: string;
  icon: LucideIcon;
  href: Href;
}[] = [
  {
    label: "Users",
    description: "Search and remove accounts",
    icon: Users,
    href: "/admin/users",
  },
  {
    label: "All transactions",
    description: "Browse activity across every account",
    icon: ArrowLeftRight,
    href: "/admin/transactions",
  },
];

export const Admin = () => {
  const router = useRouter();
  const { data, error, isLoading, refetch } = useGetAdminAnalyticsQuery();
  const { refreshing, onRefresh } = useRefresh(refetch);
  const stats = data?.data;
  const count = (value?: number) => value?.toLocaleString() ?? "- -";

  return (
    <View className="flex-1 bg-slate-50">
      <TabHeader title="Admin" />
      <ScrollView
        contentContainerClassName="gap-6 p-5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {error && !stats && <FormError message={getErrorMessage(error)} />}
        <View className="gap-3">
          <StatGrid
            cards={[
              {
                title: "Users",
                value: count(stats?.totalUsers),
                icon: Users,
                variant: "blue",
                isLoading,
              },
              {
                title: "Transactions",
                value: count(stats?.totalTransactions),
                icon: Receipt,
                variant: "blue",
                isLoading,
              },
              {
                title: "Credits",
                value: count(stats?.totalCreditTransactions),
                icon: TrendingUp,
                variant: "emerald",
                isLoading,
              },
              {
                title: "Debits",
                value: count(stats?.totalDebitTransactions),
                icon: TrendingDown,
                variant: "rose",
                isLoading,
              },
            ]}
          />
          <StatCard
            title="Average transaction"
            value={
              stats ? formatAsMoney(stats.averageTransactionAmount) : "- -"
            }
            icon={Wallet}
            variant="amber"
            isLoading={isLoading}
          />
        </View>

        <View className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {LINKS.map(({ label, description, icon: Icon, href }, index) => (
            <Pressable
              key={label}
              onPress={() => router.push(href)}
              accessibilityRole="button"
              className={`flex-row items-center gap-3 p-4 active:bg-slate-50 ${index > 0 ? "border-t border-slate-200" : ""}`}
            >
              <Icon size={20} color={COLORS.slate500} />
              <View className="flex-1">
                <Text className="text-base font-medium text-slate-900">
                  {label}
                </Text>
                <Text className="text-sm text-slate-500">{description}</Text>
              </View>
              <ChevronRight size={18} color={COLORS.slate400} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
