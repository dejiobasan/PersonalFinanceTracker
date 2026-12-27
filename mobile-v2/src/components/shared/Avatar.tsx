import { Image } from "expo-image";
import { useState } from "react";
import { Text, View } from "react-native";
import { getInitials } from "@/utils";

interface AvatarProps {
  name?: string | null;
  uri?: string | null;
  size?: number;
}

export const Avatar = ({ name, uri, size = 44 }: AvatarProps) => {
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const dimensions = { width: size, height: size, borderRadius: size / 2 };

  return (
    <View
      style={dimensions}
      className="items-center justify-center overflow-hidden bg-blue-100"
    >
      {uri && uri !== failedUri ? (
        <Image
          source={{ uri }}
          style={dimensions}
          contentFit="cover"
          onError={() => setFailedUri(uri)}
          accessible={false}
        />
      ) : (
        <Text
          className="font-bold text-blue-700"
          style={{ fontSize: size * 0.36 }}
        >
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
};
