import { Eye, EyeOff, type LucideIcon } from "lucide-react-native";
import { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { COLORS } from "@/constants";

export interface InputProps extends Omit<TextInputProps, "ref"> {
  label: string;
  error?: string;
  helperText?: string;
  leftIcon?: LucideIcon;
  isPassword?: boolean;
}

export const Input = ({
  label,
  error,
  helperText,
  leftIcon: LeftIcon,
  isPassword = false,
  editable = true,
  onFocus,
  onBlur,
  ...props
}: InputProps) => {
  const [isHidden, setIsHidden] = useState(isPassword);
  const [isFocused, setIsFocused] = useState(false);
  const ToggleIcon = isHidden ? Eye : EyeOff;

  const border = error
    ? "border-rose-500"
    : isFocused
      ? "border-blue-600"
      : "border-slate-300";

  return (
    <View className="gap-1.5">
      <Text className="text-sm font-semibold text-slate-700">{label}</Text>
      <View
        className={`min-h-[52px] flex-row items-center gap-3 rounded-xl border px-4 ${border} ${editable ? "bg-white" : "bg-slate-100"}`}
      >
        {LeftIcon && <LeftIcon size={18} color={COLORS.slate400} />}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={COLORS.slate400}
          secureTextEntry={isHidden}
          editable={editable}
          autoCapitalize={isPassword ? "none" : undefined}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          className={`flex-1 py-3 text-base leading-5 ${editable ? "text-slate-900" : "text-slate-500"}`}
          {...props}
        />
        {isPassword && (
          <Pressable
            onPress={() => setIsHidden((hidden) => !hidden)}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? "Show password" : "Hide password"}
            hitSlop={12}
          >
            <ToggleIcon size={20} color={COLORS.slate500} />
          </Pressable>
        )}
      </View>
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className="text-sm text-rose-600"
        >
          {error}
        </Text>
      ) : (
        helperText && (
          <Text className="text-sm text-slate-500">{helperText}</Text>
        )
      )}
    </View>
  );
};
