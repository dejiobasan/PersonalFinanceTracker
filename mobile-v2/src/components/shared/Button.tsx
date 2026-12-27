import type { LucideIcon } from "lucide-react-native";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { COLORS } from "@/constants";

export type ButtonVariant = "primary" | "outline" | "danger" | "dangerOutline";
export type ButtonSize = "sm" | "lg";

interface ButtonProps {
  children: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  testID?: string;
}

const variants: Record<
  ButtonVariant,
  { container: string; text: string; icon: string }
> = {
  primary: {
    container: "border-blue-600 bg-blue-600 active:bg-blue-700",
    text: "text-white",
    icon: COLORS.white,
  },
  outline: {
    container: "border-slate-300 bg-white active:bg-slate-100",
    text: "text-slate-900",
    icon: COLORS.slate900,
  },
  danger: {
    container: "border-rose-600 bg-rose-600 active:bg-rose-700",
    text: "text-white",
    icon: COLORS.white,
  },
  dangerOutline: {
    container: "border-rose-200 bg-white active:bg-rose-50",
    text: "text-rose-600",
    icon: COLORS.rose600,
  },
};

const sizes: Record<ButtonSize, { container: string; text: string }> = {
  sm: { container: "min-h-11 px-4", text: "text-sm" },
  lg: { container: "min-h-[52px] px-5", text: "text-base" },
};

export const Button = ({
  children,
  onPress,
  variant = "primary",
  size = "lg",
  isLoading = false,
  loadingText,
  disabled = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  testID,
}: ButtonProps) => {
  const style = variants[variant];
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      testID={testID}
      className={`flex-row items-center justify-center gap-2 rounded-xl border ${style.container} ${sizes[size].container} ${isDisabled ? "opacity-50" : ""}`}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={style.icon} />
      ) : (
        LeftIcon && <LeftIcon size={18} color={style.icon} />
      )}
      <Text className={`font-semibold ${style.text} ${sizes[size].text}`}>
        {isLoading && loadingText ? loadingText : children}
      </Text>
      {!isLoading && RightIcon && <RightIcon size={18} color={style.icon} />}
    </Pressable>
  );
};
