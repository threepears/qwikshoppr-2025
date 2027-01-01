import { Pressable, StyleSheet, Text } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { Header } from "@rn-vui/base";
import { type Href, router } from "expo-router";
import { useColorScheme } from "@/hooks/useColorScheme";

const GEAR_SIZE = 26;
const ARROW_SIZE = 22;

type HeaderIconProps = {
  icon: "gear" | "chevron-left";
  label: string; // Read aloud by screen readers
  onPress: () => void;
};

const HeaderIcon = ({ icon, label, onPress }: HeaderIconProps) => {
  const { colors } = useColorScheme();
  return (
    <Pressable
      aria-label={label}
      hitSlop={12}
      onPress={onPress}
      role="button"
      style={({ pressed }) => [styles.icon, pressed && styles.iconPressed]}
    >
      <FontAwesome name={icon} {...(icon === "gear" ? { color: colors.gear, size: GEAR_SIZE } : { color: colors.pale, size: ARROW_SIZE })} />
    </Pressable>
  );
};

type ScreenHeaderProps = {
  title?: string;
  backTo?: Href;
};

/** Shows the gear that opens Settings or, with backTo, an arrow back to that page. */
const ScreenHeader = ({ title = "QwikShoppr", backTo }: ScreenHeaderProps) => {
  const { colors } = useColorScheme();
  return (
    <Header
      barStyle="light-content"
      leftComponent={
        backTo ? (
          <HeaderIcon icon="chevron-left" label="Back" onPress={() => router.dismissTo(backTo)} />
        ) : undefined
      }
      centerComponent={<Text style={[styles.headerText, { textShadowColor: colors.titleShadow }]}>{title}</Text>}
      rightComponent={
        backTo ? undefined : (
          <HeaderIcon icon="gear" label="Settings" onPress={() => router.navigate("/settings")} />
        )
      }
      containerStyle={[styles.header, { backgroundColor: colors.bar }]}
    />
  );
};

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 0,
    paddingBottom: 14,
    paddingTop: 14,
  },
  headerText: {
    color: "#fff",
    fontFamily: "Verdana",
    fontSize: 22,
    fontWeight: "bold",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  icon: {
    height: 28, // About the height of the title, so the icons line up with it
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  iconPressed: {
    opacity: 0.5,
  },
});

export default ScreenHeader;
