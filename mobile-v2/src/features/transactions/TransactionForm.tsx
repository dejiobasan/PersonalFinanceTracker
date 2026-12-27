import { useLocalSearchParams, useRouter } from "expo-router";
import { Formik } from "formik";
import { Banknote, FileText, Trash2, X } from "lucide-react-native";
import { useState } from "react";
import { Alert, Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import {
  Button,
  FilterChips,
  FormError,
  FormikInput,
  Screen,
} from "@/components";
import { COLORS } from "@/constants";
import { TransactionType } from "@/enums";
import {
  useCreateTransactionMutation,
  useDeleteTransactionMutation,
  useUpdateTransactionMutation,
} from "@/services";
import { getErrorMessage } from "@/utils";
import { transactionValidationSchema } from "@/validations";

interface FormValues {
  description: string;
  /** Kept as text while typing; the schema validates it as a number */
  amount: string;
  type: TransactionType;
}

const TYPE_OPTIONS = [
  { label: "Credit", value: TransactionType.CREDIT },
  { label: "Debit", value: TransactionType.DEBIT },
];

export const TransactionForm = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    description?: string;
    amount?: string;
    type?: TransactionType;
  }>();
  const { id } = params;

  // iOS shows modals as a card below the status bar; Android fills the screen
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === "android" ? insets.top : 0;

  const [createTransaction] = useCreateTransactionMutation();
  const [updateTransaction] = useUpdateTransactionMutation();
  const [deleteTransaction, { isLoading: isDeleting }] =
    useDeleteTransactionMutation();
  const [error, setError] = useState<string | null>(null);

  const initialValues: FormValues = {
    description: params.description ?? "",
    amount: params.amount ?? "",
    type: params.type ?? TransactionType.CREDIT,
  };

  const finish = (message: string) => {
    router.back();
    Toast.show({ type: "success", text1: message });
  };

  const handleSubmit = async (values: FormValues) => {
    setError(null);
    const next = {
      description: values.description.trim(),
      amount: Number(values.amount),
      type: values.type,
    };

    try {
      if (!id) {
        const response = await createTransaction(next).unwrap();
        finish(response.message);
        return;
      }

      const changes = {
        ...(next.description !== initialValues.description && {
          description: next.description,
        }),
        ...(next.amount !== Number(initialValues.amount) && {
          amount: next.amount,
        }),
        ...(next.type !== initialValues.type && { type: next.type }),
      };
      if (Object.keys(changes).length === 0) {
        router.back();
        return;
      }
      const response = await updateTransaction({ id, body: changes }).unwrap();
      finish(response.message);
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to save transaction. Please try again."),
      );
    }
  };

  const handleDelete = async (transactionId: string) => {
    setError(null);
    try {
      const response = await deleteTransaction(transactionId).unwrap();
      finish(response.message);
    } catch (err) {
      setError(
        getErrorMessage(err, "Failed to delete transaction. Please try again."),
      );
    }
  };

  const confirmDelete = (transactionId: string) =>
    Alert.alert(
      "Delete transaction?",
      `"${initialValues.description}" will be permanently deleted.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => void handleDelete(transactionId),
        },
      ],
    );

  return (
    <Screen contentContainerStyle={{ paddingTop: topInset + 20 }}>
      <View className="flex-row items-center justify-between gap-4">
        <Text
          accessibilityRole="header"
          className="shrink text-2xl font-extrabold tracking-tight text-slate-900"
        >
          {id ? "Edit transaction" : "Add transaction"}
        </Text>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Close"
          testID="close"
          className="h-11 w-11 items-center justify-center rounded-full bg-slate-200/70 active:bg-slate-300"
        >
          <X size={20} color={COLORS.slate500} />
        </Pressable>
      </View>
      <Formik
        initialValues={initialValues}
        validationSchema={transactionValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ submitForm, isSubmitting, values, setFieldValue }) => (
          <View className="gap-5">
            <FilterChips
              options={TYPE_OPTIONS}
              value={values.type}
              onChange={(type) => void setFieldValue("type", type)}
            />
            <FormikInput
              name="amount"
              label="Amount (₦)"
              placeholder="0.00"
              leftIcon={Banknote}
              keyboardType="decimal-pad"
              // Some locales type a comma on the decimal pad
              onChangeText={(text) =>
                void setFieldValue("amount", text.replace(",", "."))
              }
            />
            <FormikInput
              name="description"
              label="Description"
              placeholder="e.g. Grocery shopping"
              leftIcon={FileText}
              maxLength={255}
            />
            <FormError message={error} />
            <Button
              onPress={submitForm}
              isLoading={isSubmitting}
              loadingText="Saving..."
              disabled={isDeleting}
              testID="submit"
            >
              {id ? "Save Changes" : "Add Transaction"}
            </Button>
            {id && (
              <Button
                variant="dangerOutline"
                leftIcon={Trash2}
                onPress={() => confirmDelete(id)}
                isLoading={isDeleting}
                loadingText="Deleting..."
                disabled={isSubmitting}
                testID="delete"
              >
                Delete
              </Button>
            )}
          </View>
        )}
      </Formik>
    </Screen>
  );
};
