import { Pressable, Text, View } from "react-native";

interface FilterChipsProps<T extends string> {
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}

export const FilterChips = <T extends string>({
  options,
  value,
  onChange,
}: FilterChipsProps<T>) => (
  <View className="flex-row rounded-xl bg-slate-200/70 p-1">
    {options.map((option) => {
      const isActive = option.value === value;
      return (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          accessibilityRole="button"
          accessibilityState={{ selected: isActive }}
          testID={`filter-${option.value}`}
          className={`min-h-11 flex-1 items-center justify-center rounded-lg ${isActive ? "bg-white" : ""}`}
        >
          <Text
            className={`text-sm font-semibold ${isActive ? "text-blue-700" : "text-slate-600"}`}
          >
            {option.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);
