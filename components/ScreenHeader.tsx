import { Pressable, StyleSheet, Text } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { Header } from "@rn-vui/base";
import { router } from "expo-router";

const GEAR = { color: "#9eb495", size: 26 };
const ARROW = { color: "#e6f2dc", size: 22 };

type HeaderIconProps = {
  icon: "gear" | "chevron-left";
  label: string; // Read aloud by screen readers
  onPress: () => void;
};

const HeaderIcon = ({ icon, label, onPress }: HeaderIconProps) => (
  <Pressable
    aria-label={label}
    hitSlop={12}
    onPress={onPress}
    role="button"
    style={({ pressed }) => [styles.icon, pressed && styles.iconPressed]}
  >
    <FontAwesome name={icon} {...(icon === "gear" ? GEAR : ARROW)} />
  </Pressable>
);

/** Shows the gear that opens Settings or, with showBack, an arrow back to the list. */
const ScreenHeader = ({ showBack = false }: { showBack?: boolean }) => (
  <Header
    barStyle="light-content"
    leftComponent={
      showBack ? (
        <HeaderIcon icon="chevron-left" label="Back to list" onPress={() => router.dismissTo("/")} />
      ) : undefined
    }
    centerComponent={<Text style={styles.headerText}>QwikShoppr</Text>}
    rightComponent={
      showBack ? undefined : (
        <HeaderIcon icon="gear" label="Settings" onPress={() => router.navigate("/settings")} />
      )
    }
    containerStyle={styles.header}
  />
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#28431b",
    borderBottomWidth: 0,
    paddingBottom: 14,
    paddingTop: 14,
  },
  headerText: {
    color: "#fff",
    fontFamily: "Verdana",
    fontSize: 22,
    fontWeight: "bold",
    textShadowColor: "#1a3311",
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
