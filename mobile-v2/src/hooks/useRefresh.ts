import { useState } from "react";

/** Pull-to-refresh state that only spins for user-initiated refreshes. */
export const useRefresh = (...refetchers: (() => PromiseLike<unknown>)[]) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.allSettled(refetchers.map((refetch) => refetch()));
    setRefreshing(false);
  };

  return { refreshing, onRefresh };
};
