import { View } from "react-native";

export const Skeleton = ({ className = "" }: { className?: string }) => (
  <View className={`animate-pulse rounded-lg bg-slate-200 ${className}`} />
);

export const RowSkeleton = () => (
  <View className="flex-row items-center gap-3 bg-white px-5 py-4">
    <Skeleton className="h-11 w-11 rounded-full" />
    <View className="flex-1 gap-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-1/3" />
    </View>
    <Skeleton className="h-4 w-20" />
  </View>
);
