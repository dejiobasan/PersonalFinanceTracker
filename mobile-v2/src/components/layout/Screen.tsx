import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScreenProps extends ScrollViewProps {
  children: ReactNode;
  contentClassName?: string;
}

/** Scrolling, keyboard-aware screen body. */
export const Screen = ({
  children,
  contentClassName = "gap-5 p-5",
  contentContainerStyle,
  ...props
}: ScreenProps) => {
  const insets = useSafeAreaInsets();

  return (
    // iOS insets the scroll view itself, which also works under headers and in sheets
    <KeyboardAvoidingView
      behavior="padding"
      enabled={Platform.OS === "android"}
      className="flex-1 bg-slate-50"
    >
      <ScrollView
        automaticallyAdjustKeyboardInsets
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        contentContainerClassName={contentClassName}
        contentContainerStyle={[
          Platform.OS === "android" && { paddingBottom: insets.bottom + 20 },
          contentContainerStyle,
        ]}
        {...props}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
