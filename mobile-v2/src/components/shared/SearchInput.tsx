import { Search, X } from "lucide-react-native";
import { Pressable, TextInput, View } from "react-native";
import { COLORS } from "@/constants";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export const SearchInput = ({
  value,
  onChange,
  placeholder,
}: SearchInputProps) => (
  <View className="min-h-12 flex-row items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
    <Search size={18} color={COLORS.slate400} />
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={COLORS.slate400}
      accessibilityLabel={placeholder}
      autoCorrect={false}
      returnKeyType="search"
      testID="search"
      className="flex-1 py-3 text-base leading-5 text-slate-900"
    />
    {value ? (
      <Pressable
        onPress={() => onChange("")}
        accessibilityRole="button"
        accessibilityLabel="Clear search"
        hitSlop={12}
      >
        <X size={18} color={COLORS.slate500} />
      </Pressable>
    ) : null}
  </View>
);
