import { CloudOff } from "lucide-react-native";
import type { ReactElement } from "react";
import {
  ActivityIndicator,
  FlatList,
  type FlatListProps,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getErrorMessage } from "@/utils";
import { Button } from "./Button";
import { EmptyState, type EmptyStateProps } from "./EmptyState";
import { RowSkeleton } from "./Skeleton";

interface InfiniteQuery {
  isFetching: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  hasNextPage: boolean;
  error?: unknown;
  refetch: () => unknown;
  fetchNextPage: () => unknown;
}

interface InfiniteListProps<T> extends Pick<
  FlatListProps<T>,
  "renderItem" | "contentInsetAdjustmentBehavior"
> {
  /** Undefined until the current filter's first page has loaded */
  items: T[] | undefined;
  getId: (item: T) => string;
  query: InfiniteQuery;
  header?: ReactElement;
  empty: EmptyStateProps;
  refreshing: boolean;
  onRefresh: () => void;
}

export const InfiniteList = <T,>({
  items,
  getId,
  query,
  header,
  empty,
  refreshing,
  onRefresh,
  ...props
}: InfiniteListProps<T>) => {
  const insets = useSafeAreaInsets();

  const placeholder = items ? (
    <EmptyState {...empty} />
  ) : query.error && !query.isFetching ? (
    <EmptyState
      icon={CloudOff}
      title="Couldn't load this list"
      description={getErrorMessage(query.error)}
      action={{ label: "Try again", onPress: () => void query.refetch() }}
    />
  ) : (
    <View>
      {Array.from({ length: 6 }, (_, index) => (
        <RowSkeleton key={index} />
      ))}
    </View>
  );

  const footer = query.isFetchingNextPage ? (
    <ActivityIndicator className="py-6" />
  ) : query.isFetchNextPageError ? (
    <View className="items-center gap-3 py-6">
      <Text className="text-sm text-slate-500">Couldn&apos;t load more.</Text>
      <Button
        size="sm"
        variant="outline"
        onPress={() => void query.fetchNextPage()}
      >
        Try again
      </Button>
    </View>
  ) : undefined;

  return (
    <FlatList
      data={items ?? []}
      keyExtractor={getId}
      ListHeaderComponent={header}
      ListEmptyComponent={placeholder}
      ListFooterComponent={footer}
      ItemSeparatorComponent={() => (
        <View className="ml-[76px] h-px bg-slate-200" />
      )}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReachedThreshold={0.5}
      onEndReached={() => {
        if (
          query.hasNextPage &&
          !query.isFetching &&
          !query.isFetchNextPageError
        ) {
          void query.fetchNextPage();
        }
      }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      className="flex-1 bg-slate-50"
      {...props}
    />
  );
};
