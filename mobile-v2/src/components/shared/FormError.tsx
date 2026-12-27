import { CircleAlert } from "lucide-react-native";
import { Text, View } from "react-native";
import { COLORS } from "@/constants";

/** Submit errors sit in the form: toasts can be hidden behind sheets. */
export const FormError = ({ message }: { message?: string | null }) =>
  message ? (
    <View
      accessibilityLiveRegion="assertive"
      accessibilityRole="alert"
      testID="form-error"
      className="flex-row gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4"
    >
      <CircleAlert size={20} color={COLORS.rose600} />
      <Text className="flex-1 text-sm leading-5 text-rose-800">{message}</Text>
    </View>
  ) : null;
