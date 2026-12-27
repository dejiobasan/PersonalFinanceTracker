import type { Href } from "expo-router";
import type { TransactionItem } from "@/components";

/** Opens the form sheet: empty to create, prefilled to edit. */
export const transactionFormHref = (transaction?: TransactionItem): Href => ({
  pathname: "/transaction-form",
  params: transaction
    ? {
        id: transaction.transactionId,
        description: transaction.description,
        amount: String(transaction.amount),
        type: transaction.type,
      }
    : {},
});
