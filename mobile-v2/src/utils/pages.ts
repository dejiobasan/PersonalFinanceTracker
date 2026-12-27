interface Page<T> {
  data: { items: T[] };
}

/**
 * Flattens infinite-query pages. Pages are offset based, so a row can repeat
 * when records are added between fetches; the first occurrence wins.
 */
export const flattenPages = <T>(
  pages: Page<T>[] | undefined,
  getId: (item: T) => string,
): T[] => {
  const byId = new Map<string, T>();
  pages?.forEach((page) =>
    page.data.items.forEach((item) => {
      const id = getId(item);
      if (!byId.has(id)) byId.set(id, item);
    }),
  );
  return [...byId.values()];
};
