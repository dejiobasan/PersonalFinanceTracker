import { Link, type LinkProps } from "expo-router";
import { Text } from "react-native";

type TextLinkProps = Omit<LinkProps, "asChild" | "style">;

/** Router links don't take NativeWind classes themselves, so style a Text. */
export const TextLink = ({
  children,
  className = "",
  ...props
}: TextLinkProps) => (
  <Link {...props} asChild>
    <Text className={`font-semibold text-blue-600 ${className}`}>
      {children}
    </Text>
  </Link>
);
