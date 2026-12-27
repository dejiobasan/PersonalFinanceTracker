import { Camera } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { COLORS } from "@/constants";
import { getErrorMessage, pickAvatar } from "@/utils";
import { Avatar } from "./Avatar";

interface AvatarPickerProps {
  name?: string;
  /** Currently saved picture */
  currentUri?: string | null;
  /** Newly picked picture as a data URI; empty when none is staged */
  value: string;
  onChange: (value: string) => void;
}

export const AvatarPicker = ({
  name,
  currentUri,
  value,
  onChange,
}: AvatarPickerProps) => {
  const [isPicking, setIsPicking] = useState(false);

  const handlePick = async () => {
    setIsPicking(true);
    try {
      const picked = await pickAvatar();
      if (picked) onChange(picked);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: getErrorMessage(error, "Couldn't open that photo. Try another."),
      });
    }
    setIsPicking(false);
  };

  return (
    <View className="flex-row items-center gap-4">
      <Avatar name={name} uri={value || currentUri} size={72} />
      <View className="flex-1 items-start gap-1">
        <Pressable
          onPress={handlePick}
          disabled={isPicking}
          accessibilityRole="button"
          className="min-h-11 flex-row items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 active:bg-slate-100"
        >
          {isPicking ? (
            <ActivityIndicator size="small" />
          ) : (
            <Camera size={18} color={COLORS.slate900} />
          )}
          <Text className="font-semibold text-slate-900">
            {value || currentUri ? "Change photo" : "Add photo"}
          </Text>
        </Pressable>
        {value ? (
          <Pressable
            onPress={() => onChange("")}
            accessibilityRole="button"
            hitSlop={8}
            className="py-1"
          >
            <Text className="text-sm font-medium text-rose-600">
              Discard new photo
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};
