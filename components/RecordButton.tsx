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
import { useColorScheme } from "@/hooks/useColorScheme";

const PULSE_MS = 1400; // One direction: dark to bright, or bright to dark
const STROKE = 2; // Thickness of the line around the edge
const BUTTON_PADDING = 11; // Above and below the text; raise it for a taller button

type RecordButtonProps = {
  recording: boolean;
  onPress: () => void;
};

const RecordButton = ({ recording, onPress }: RecordButtonProps) => {
  const { buttonColors: colors } = useColorScheme();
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

  const faceColor = {
    backgroundColor: colors.middle,
    backgroundImage: `linear-gradient(to bottom, ${colors.dark} 0%, ${colors.light} 100%)`,
  };
  // Borders can't be gradients, so this shows around the edge of the face on top of it.
  // It is the face's gradient upside down, which gives the button a raised look.
  const strokeColor = {
    backgroundColor: colors.middle,
    backgroundImage: `linear-gradient(to bottom, ${colors.light} 0%, ${colors.dark} 100%)`,
  };
  // Brightest in the middle, so the button looks lit from behind
  const glowColor = {
    backgroundColor: colors.glow,
    backgroundImage: `radial-gradient(ellipse at center, ${colors.glowCenter} 0%, ${colors.glow} 45%, ${colors.glowEdge} 100%)`,
  };

  return (
    <View style={[styles.stroke, strokeColor]}>
      <View style={[styles.face, recording && { backgroundColor: colors.recording }]}>
        {recording && <Animated.View style={[StyleSheet.absoluteFill, glowColor, glowStyle]} />}
        <Button
          onPress={onPress}
          buttonStyle={[styles.button, recording ? styles.clear : faceColor]}
          titleStyle={styles.title}
          title={recording ? "Stop Recording" : "Start Recording"}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: BUTTON_PADDING,
  },
  clear: {
    backgroundColor: "transparent",
  },
  face: {
    borderRadius: 6 - STROKE,
    overflow: "hidden",
  },
  stroke: {
    borderRadius: 6,
    padding: STROKE,
    width: "100%",
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default RecordButton;
