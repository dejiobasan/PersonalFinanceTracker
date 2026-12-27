import { Image } from "expo-image";
import { StyleSheet } from "react-native";

/** The brand shapes from the web auth panel, stretched so every corner shows. */
export const BrandBackground = () => (
  <Image
    source={require("@/assets/images/bg-shape.png")}
    style={StyleSheet.absoluteFill}
    contentFit="fill"
    accessible={false}
  />
);
