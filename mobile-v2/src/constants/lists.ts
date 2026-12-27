import { TransactionType } from "@/enums";

export const PAGE_SIZE = 20;
export const DASHBOARD_PREVIEW_LIMIT = 5;
export const SEARCH_DEBOUNCE_MS = 350;

export type TransactionFilterType = "ALL" | TransactionType;

export const TRANSACTION_TYPE_FILTERS: {
  label: string;
  value: TransactionFilterType;
}[] = [
  { label: "All", value: "ALL" },
  { label: "Credit", value: TransactionType.CREDIT },
  { label: "Debit", value: TransactionType.DEBIT },
];
