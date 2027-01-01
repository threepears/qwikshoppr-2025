import { Children, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { type Href, router } from "expo-router";

/** A white rounded box of rows, with a thin line between them. */
export const SettingsGroup = ({ children }: { children: ReactNode }) => (
  <View style={styles.group}>
    {Children.toArray(children).map((row, index) => (
      <View key={index}>
        {index > 0 && <View style={styles.divider} />}
        {row}
      </View>
    ))}
  </View>
);

type SettingsRowProps = {
  label: string;
  value?: string;
  color?: string; // Shows a square of this color
  colorName?: string; // Read aloud by screen readers in place of the square
  href: Href; // The page where the setting is changed
};

export const SettingsRow = ({ label, value, color, colorName, href }: SettingsRowProps) => (
  <Pressable
    onPress={() => router.navigate(href)}
    role="button"
    style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
  >
    <Text style={styles.label}>{label}</Text>
    <Text numberOfLines={1} style={styles.value}>{value}</Text>
    {color && <View aria-label={colorName} style={[styles.square, { backgroundColor: color }]} />}
    <FontAwesome name="angle-right" size={24} color="#c7c7cc" />
  </Pressable>
);

const styles = StyleSheet.create({
  divider: {
    backgroundColor: "#d1d1d6",
    height: StyleSheet.hairlineWidth,
    marginLeft: 16,
  },
  group: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 24,
    overflow: "hidden",
  },
  label: {
    color: "#3a3a3c",
    fontSize: 17,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    minHeight: 50,
    paddingHorizontal: 16,
  },
  rowPressed: {
    backgroundColor: "#e5e5ea",
  },
  square: {
    borderRadius: 5,
    height: 26,
    width: 26,
  },
  value: {
    color: "#8e8e93",
    flex: 1,
    fontSize: 17,
    textAlign: "right",
  },
});
