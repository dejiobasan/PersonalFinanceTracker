import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  CloudOff,
  Receipt,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react-native";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Avatar,
  BrandBackground,
  EmptyState,
  RowSkeleton,
  StatGrid,
  TransactionRow,
  TextLink,
} from "@/components";
import { COLORS, DASHBOARD_PREVIEW_LIMIT } from "@/constants";
import { useRefresh } from "@/hooks";
import {
  useGetRecentTransactionsQuery,
  useGetUserAnalyticsQuery,
} from "@/services";
import { selectAuthUser, useAppSelector } from "@/store";
import { formatAsMoney, getErrorMessage } from "@/utils";
import { transactionFormHref } from "@/features/transactions/href";

export const Dashboard = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const user = useAppSelector(selectAuthUser);

  const analytics = useGetUserAnalyticsQuery();
  const recent = useGetRecentTransactionsQuery(DASHBOARD_PREVIEW_LIMIT);
  const { refreshing, onRefresh } = useRefresh(
    analytics.refetch,
    recent.refetch,
  );

  const stats = analytics.data?.data;
  const count = (value?: number) => value?.toLocaleString() ?? "- -";
  const isLoading = analytics.isLoading;
  const transactions = recent.data?.data.items;

  return (
    <ScrollView
      className="flex-1 bg-slate-50"
      contentInsetAdjustmentBehavior="never"
      contentContainerClassName="pb-8"
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={COLORS.primary}
          progressViewOffset={insets.top}
        />
      }
    >
      <StatusBar style="light" />
      <View
        className="overflow-hidden rounded-b-3xl bg-blue-600 px-5 pb-20"
        style={{ paddingTop: insets.top + 16 }}
      >
        <BrandBackground />
        <View className="flex-row items-center justify-between gap-4">
          <View className="flex-1">
            <Text className="text-base text-white">Welcome back,</Text>
            <Text
              accessibilityRole="header"
              className="text-2xl font-extrabold tracking-tight text-white"
              numberOfLines={1}
            >
              {user?.name}
            </Text>
          </View>
          <Avatar name={user?.name} uri={user?.userImage} size={48} />
        </View>
      </View>

      <View className="-mt-12 gap-6 px-5">
        <StatGrid
          cards={[
            {
              title: "Transactions",
              value: count(stats?.totalUserTransactions),
              icon: Receipt,
              variant: "blue",
              isLoading,
            },
            {
              title: "Average amount",
              value: stats
                ? formatAsMoney(stats.averageUserTransactionAmount)
                : "- -",
              icon: Wallet,
              variant: "amber",
              isLoading,
            },
            {
              title: "Credits",
              value: count(stats?.totalUserCreditTransactions),
              icon: TrendingUp,
              variant: "emerald",
              isLoading,
            },
            {
              title: "Debits",
              value: count(stats?.totalUserDebitTransactions),
              icon: TrendingDown,
              variant: "rose",
              isLoading,
            },
          ]}
        />

        <View className="gap-3">
          <View className="flex-row items-center justify-between">
            <Text
              accessibilityRole="header"
              className="text-lg font-bold text-slate-900"
            >
              Recent transactions
            </Text>
            <TextLink href="/transactions" className="py-2 text-sm">
              View all
            </TextLink>
          </View>
          <View className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {recent.isLoading ? (
              [0, 1, 2].map((row) => <RowSkeleton key={row} />)
            ) : !transactions ? (
              <EmptyState
                icon={CloudOff}
                title="Couldn't load transactions"
                description={getErrorMessage(recent.error)}
                action={{ label: "Try again", onPress: () => void onRefresh() }}
              />
            ) : transactions.length === 0 ? (
              <EmptyState
                icon={Receipt}
                title="No transactions yet"
                description="Add your first one to start tracking your money."
                action={{
                  label: "Add transaction",
                  onPress: () => router.push(transactionFormHref()),
                }}
              />
            ) : (
              transactions.map((transaction, index) => (
                <View
                  key={transaction.transactionId}
                  className={index > 0 ? "border-t border-slate-200" : ""}
                >
                  <TransactionRow
                    transaction={transaction}
                    onPress={() =>
                      router.push(transactionFormHref(transaction))
                    }
                  />
                </View>
              ))
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
