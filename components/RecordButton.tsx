import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Button } from "@rn-vui/base";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const PULSE_MS = 1400; // One direction: dark to bright, or bright to dark

type RecordButtonProps = {
  recording: boolean;
  onPress: () => void;
};

const RecordButton = ({ recording, onPress }: RecordButtonProps) => {
  const glow = useSharedValue(0);

  useEffect(() => {
    if (!recording) return;
    glow.value = 0;
    // Reanimated skips this animation when the device's Reduce Motion setting is on
    glow.value = withRepeat(
      withTiming(1, { duration: PULSE_MS, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    return () => cancelAnimation(glow);
  }, [recording, glow]);

  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={[styles.container, recording && styles.recording]}>
      {recording && <Animated.View style={[StyleSheet.absoluteFill, styles.glow, glowStyle]} />}
      <Button
        onPress={onPress}
        buttonStyle={recording ? styles.clear : styles.idle}
        titleStyle={styles.title}
        title={recording ? "Stop Recording" : "Create List"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  clear: {
    backgroundColor: "transparent",
  },
  container: {
    borderRadius: 6,
    overflow: "hidden",
    width: "100%",
  },
  // Brightest in the middle, so the button looks lit from behind
  glow: {
    backgroundColor: "#ff1a1a",
    backgroundImage: "radial-gradient(ellipse at center, #ff4d40 0%, #ff1a1a 45%, #e60000 100%)",
  },
  idle: {
    backgroundColor: "#800000",
    backgroundImage: "linear-gradient(to bottom, #660000 0%, #8c0000 100%)",
  },
  recording: {
    backgroundColor: "#c40000",
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default RecordButton;
