import { useRouter } from "expo-router";
import { Plus, Receipt } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import {
  Button,
  FilterChips,
  InfiniteList,
  TabHeader,
  TransactionRow,
  type TransactionItem,
} from "@/components";
import {
  TRANSACTION_TYPE_FILTERS,
  type TransactionFilterType,
} from "@/constants";
import { useRefresh } from "@/hooks";
import { useGetUserTransactionsInfiniteQuery } from "@/services";
import { flattenPages } from "@/utils";
import { transactionFormHref } from "./href";

const getId = (transaction: TransactionItem) => transaction.transactionId;

export const Transactions = () => {
  const router = useRouter();
  const [filter, setFilter] = useState<TransactionFilterType>("ALL");
  const query = useGetUserTransactionsInfiniteQuery(
    filter === "ALL" ? {} : { type: filter },
  );
  const { refreshing, onRefresh } = useRefresh(query.refetch);
  const addTransaction = () => router.push(transactionFormHref());

  return (
    <View className="flex-1 bg-slate-50">
      <TabHeader
        title="Transactions"
        action={
          <Button
            size="sm"
            leftIcon={Plus}
            onPress={addTransaction}
            testID="add-transaction"
          >
            Add
          </Button>
        }
      />
      <View className="px-5 py-3">
        <FilterChips
          options={TRANSACTION_TYPE_FILTERS}
          value={filter}
          onChange={setFilter}
        />
      </View>
      <InfiniteList
        items={
          query.currentData && flattenPages(query.currentData.pages, getId)
        }
        getId={getId}
        query={query}
        refreshing={refreshing}
        onRefresh={onRefresh}
        renderItem={({ item }) => (
          <TransactionRow
            transaction={item}
            onPress={() => router.push(transactionFormHref(item))}
          />
        )}
        empty={
          filter === "ALL"
            ? {
                icon: Receipt,
                title: "No transactions yet",
                description: "Add your first one to start tracking your money.",
                action: { label: "Add transaction", onPress: addTransaction },
              }
            : {
                icon: Receipt,
                title: `No ${filter.toLowerCase()} transactions`,
                description: "Nothing matches this filter.",
                action: { label: "Show all", onPress: () => setFilter("ALL") },
              }
        }
      />
    </View>
  );
};
