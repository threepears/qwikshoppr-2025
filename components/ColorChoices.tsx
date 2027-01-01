import { Pressable, StyleSheet, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

type ColorChoicesProps<T extends string> = {
  choices: { id: T; name: string; color: string }[];
  selected: T;
  onSelect: (id: T) => void;
};

/** A row of labeled color squares, with a checkmark on the selected one. */
const ColorChoices = <T extends string>({ choices, selected, onSelect }: ColorChoicesProps<T>) => (
  <View role="radiogroup" style={styles.choices}>
    {choices.map(({ id, name, color }) => (
      <Pressable
        key={id}
        aria-checked={id === selected}
        aria-label={name}
        onPress={() => onSelect(id)}
        role="radio"
        style={({ pressed }) => [styles.choice, pressed && styles.choicePressed]}
      >
        <View style={[styles.square, { backgroundColor: color }]}>
          {id === selected && <FontAwesome name="check" size={22} color="#fff" />}
        </View>
        <Text numberOfLines={1} style={styles.name}>{name}</Text>
      </Pressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  choice: {
    alignItems: "center",
    flex: 1,
    gap: 6,
  },
  choicePressed: {
    opacity: 0.5,
  },
  choices: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  name: {
    color: "#3a3a3c",
    fontSize: 12,
  },
  square: {
    alignItems: "center",
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
});

export default ColorChoices;
