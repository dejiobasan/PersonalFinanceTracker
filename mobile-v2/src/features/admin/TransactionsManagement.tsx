import { Receipt, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Alert, View } from "react-native";
import Toast from "react-native-toast-message";
import {
  Button,
  FilterChips,
  InfiniteList,
  SearchInput,
  TransactionRow,
  type TransactionItem,
} from "@/components";
import {
  SEARCH_DEBOUNCE_MS,
  TRANSACTION_TYPE_FILTERS,
  type TransactionFilterType,
} from "@/constants";
import { useDebouncedValue, useRefresh } from "@/hooks";
import {
  useDeleteAllTransactionsMutation,
  useGetAdminAnalyticsQuery,
  useGetAllTransactionsInfiniteQuery,
} from "@/services";
import { flattenPages, getErrorMessage } from "@/utils";

const getId = (transaction: TransactionItem) => transaction.transactionId;

export const TransactionsManagement = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TransactionFilterType>("ALL");
  const name = useDebouncedValue(search.trim(), SEARCH_DEBOUNCE_MS);

  const analytics = useGetAdminAnalyticsQuery();
  const query = useGetAllTransactionsInfiniteQuery({
    ...(name ? { name } : {}),
    ...(filter !== "ALL" ? { type: filter } : {}),
  });
  const { refreshing, onRefresh } = useRefresh(
    query.refetch,
    analytics.refetch,
  );
  const [deleteAll, { isLoading: isDeleting }] =
    useDeleteAllTransactionsMutation();

  // Unfiltered: "Delete all" ignores the search and filter above it
  const total = analytics.data?.data.totalTransactions ?? 0;

  const handleDeleteAll = async () => {
    try {
      const response = await deleteAll().unwrap();
      Toast.show({ type: "success", text1: response.message });
    } catch (err) {
      Toast.show({
        type: "error",
        text1: getErrorMessage(
          err,
          "Failed to delete transactions. Please try again.",
        ),
      });
    }
  };

  const confirmDeleteAll = () =>
    Alert.alert(
      "Delete every transaction?",
      `This permanently deletes all ${total.toLocaleString()} transactions for every user, not just the ones shown. It can't be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete all",
          style: "destructive",
          onPress: () => void handleDeleteAll(),
        },
      ],
    );

  return (
    <InfiniteList
      items={query.currentData && flattenPages(query.currentData.pages, getId)}
      getId={getId}
      query={query}
      refreshing={refreshing}
      onRefresh={onRefresh}
      contentInsetAdjustmentBehavior="automatic"
      header={
        <View className="gap-3 px-5 py-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by user name"
          />
          <FilterChips
            options={TRANSACTION_TYPE_FILTERS}
            value={filter}
            onChange={setFilter}
          />
          {total > 0 && (
            <Button
              size="sm"
              variant="dangerOutline"
              leftIcon={Trash2}
              onPress={confirmDeleteAll}
              isLoading={isDeleting}
              loadingText="Deleting..."
              testID="delete-all"
            >
              Delete all transactions
            </Button>
          )}
        </View>
      }
      renderItem={({ item }) => <TransactionRow transaction={item} showOwner />}
      empty={{
        icon: Receipt,
        title: "No transactions found",
        description:
          name || filter !== "ALL"
            ? "Nothing matches this search or filter."
            : "Transactions will appear here once users add them.",
      }}
    />
  );
};
