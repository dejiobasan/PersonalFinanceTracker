import { ArrowDownLeft, ArrowUpRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { COLORS } from "@/constants";
import { TransactionType } from "@/enums";
import type { IApiService } from "@/types";
import { formatAsMoney, formatDate, formatDateTime } from "@/utils";

export type TransactionItem = IApiService["schemas"]["TransactionDataDto"];

interface TransactionRowProps {
  transaction: TransactionItem;
  onPress?: () => void;
  /** Show who owns the transaction (admin list) */
  showOwner?: boolean;
}

export const TransactionRow = ({
  transaction,
  onPress,
  showOwner = false,
}: TransactionRowProps) => {
  const isCredit = transaction.type === TransactionType.CREDIT;
  const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;
  const amount = `${isCredit ? "+" : "-"}${formatAsMoney(transaction.amount)}`;
  const date = formatDate(transaction.dateCreated);

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${transaction.description}, ${isCredit ? "credit" : "debit"}, ${amount}, ${date}`}
      accessibilityHint={onPress ? "Edits this transaction" : undefined}
      className="flex-row items-center gap-3 bg-white px-5 py-3.5 active:bg-slate-50"
    >
      <View
        className={`h-11 w-11 items-center justify-center rounded-full ${isCredit ? "bg-emerald-50" : "bg-rose-50"}`}
      >
        <Icon size={20} color={isCredit ? COLORS.emerald600 : COLORS.rose600} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text
          className="text-base font-semibold text-slate-900"
          numberOfLines={1}
        >
          {transaction.description}
        </Text>
        <Text className="text-sm text-slate-500" numberOfLines={1}>
          {showOwner && transaction.user
            ? `${transaction.user.name} · ${date}`
            : formatDateTime(transaction.dateCreated)}
        </Text>
      </View>
      <Text
        className={`text-base font-bold ${isCredit ? "text-emerald-700" : "text-rose-700"}`}
        style={{ fontVariant: ["tabular-nums"] }}
      >
        {amount}
      </Text>
    </Pressable>
  );
};
