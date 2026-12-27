import { type ComponentRef, useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export const OTP_LENGTH = 6;

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

/** Six boxes over one real input, so paste and code autofill just work. */
export const OtpInput = ({ value, onChange, disabled }: OtpInputProps) => {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [isFocused, setIsFocused] = useState(false);
  const activeIndex = Math.min(value.length, OTP_LENGTH - 1);

  return (
    <Pressable onPress={() => inputRef.current?.focus()} accessible={false}>
      <View className="flex-row gap-2" pointerEvents="none">
        {Array.from({ length: OTP_LENGTH }, (_, index) => (
          <View
            key={index}
            className={`h-14 flex-1 items-center justify-center rounded-xl border-2 bg-white ${
              (isFocused && index === activeIndex) || value[index]
                ? "border-blue-600"
                : "border-slate-300"
            }`}
          >
            <Text className="text-2xl font-bold text-slate-900">
              {value[index] ?? ""}
            </Text>
          </View>
        ))}
      </View>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(text) =>
          onChange(text.replace(/\D/g, "").slice(0, OTP_LENGTH))
        }
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        editable={!disabled}
        autoFocus
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        accessibilityLabel="6-digit verification code"
        testID="otp"
        caretHidden
        // Covers the boxes but stays invisible, so long-press paste still works
        className="absolute inset-0 text-transparent opacity-[0.02]"
      />
    </Pressable>
  );
};
