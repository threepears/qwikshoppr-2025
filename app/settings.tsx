import { StyleSheet, Text, View } from "react-native";
import ScreenHeader from "@/components/ScreenHeader";

export default function Settings() {
  return (
    <View style={styles.container}>
      <ScreenHeader showBack />
      <Text role="heading" style={styles.subhead}>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#3f6b2e",
    flex: 1,
  },
  subhead: {
    color: "#fff",
    fontFamily: "Verdana",
    fontSize: 18,
    fontWeight: "bold",
    padding: 16,
    textTransform: "uppercase",
  },
});
