import { CloudOff } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";
import { Button } from "@/components";
import { COLORS } from "@/constants";

interface OfflineScreenProps {
  onRetry: () => Promise<void>;
}

export const OfflineScreen = ({ onRetry }: OfflineScreenProps) => {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    await onRetry();
    setIsRetrying(false);
  };

  return (
    <View className="flex-1 justify-center gap-6 px-6">
      <View className="items-center gap-3">
        <CloudOff size={40} color={COLORS.primary} />
        <Text className="text-center text-2xl font-extrabold text-slate-900">
          Can&apos;t reach the server
        </Text>
        <Text className="text-center text-base text-slate-500">
          You&apos;re still signed in. Check your connection and try again.
        </Text>
      </View>
      <Button
        onPress={handleRetry}
        isLoading={isRetrying}
        loadingText="Connecting..."
      >
        Try again
      </Button>
    </View>
  );
};
