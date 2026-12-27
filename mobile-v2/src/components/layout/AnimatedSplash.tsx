import * as SplashScreen from "expo-splash-screen";
import { Wallet } from "lucide-react-native";
import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  Easing,
  FadeOut,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { COLORS } from "@/constants";
import { BrandBackground } from "./BrandBackground";

const MIN_VISIBLE_MS = 1600;

interface AnimatedSplashProps {
  /** The app behind the splash is ready to be shown */
  isReady: boolean;
}

/** Takes over from the plain native splash, then fades into the app. */
export const AnimatedSplash = ({ isReady }: AnimatedSplashProps) => {
  const [minTimePassed, setMinTimePassed] = useState(false);
  const shapes = useSharedValue(0);
  const wordmark = useSharedValue(0);

  useEffect(() => {
    const timing = {
      duration: 700,
      easing: Easing.out(Easing.cubic),
      reduceMotion: ReduceMotion.System,
    };
    shapes.set(withTiming(1, timing));
    wordmark.set(withDelay(300, withTiming(1, timing), ReduceMotion.System));

    const timer = setTimeout(() => setMinTimePassed(true), MIN_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [shapes, wordmark]);

  const shapesStyle = useAnimatedStyle(() => ({
    opacity: shapes.get(),
    transform: [{ scale: 1.25 - 0.25 * shapes.get() }],
  }));
  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmark.get(),
    transform: [{ translateY: 16 * (1 - wordmark.get()) }],
  }));

  if (isReady && minTimePassed) return null;

  return (
    <Animated.View
      exiting={FadeOut.duration(350)}
      style={[StyleSheet.absoluteFill, styles.container]}
      onLayout={() => SplashScreen.hide()}
      accessibilityLabel="Finance Tracker is loading"
      testID="splash"
    >
      <Animated.View style={[StyleSheet.absoluteFill, shapesStyle]}>
        <BrandBackground />
      </Animated.View>

      {/* Same size and position as the native splash logo, so it doesn't jump */}
      <Wallet size={80} color={COLORS.white} />
      <Animated.View style={[styles.wordmark, wordmarkStyle]}>
        <Text className="text-3xl font-bold tracking-tight text-white">
          Finance<Text className="font-extrabold text-blue-200">Tracker</Text>
        </Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  wordmark: { position: "absolute", top: "50%", marginTop: 56 },
});
