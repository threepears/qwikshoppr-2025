import { StyleSheet, View } from "react-native";
import ColorChoices from "@/components/ColorChoices";
import ScreenHeader from "@/components/ScreenHeader";
import { SettingsGroup } from "@/components/SettingsList";
import { useColorScheme } from "@/hooks/useColorScheme";
import { BUTTON_COLORS, BUTTON_COLOR_IDS } from "@/lib/buttonColors";

const CHOICES = BUTTON_COLOR_IDS.map((id) => ({ id, name: BUTTON_COLORS[id].name, color: BUTTON_COLORS[id].middle }));

export default function ButtonColor() {
  const { colors, buttonColorId, setButtonColorId } = useColorScheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Button Color" backTo="/settings" />
      <SettingsGroup>
        <ColorChoices choices={CHOICES} selected={buttonColorId} onSelect={setButtonColorId} />
      </SettingsGroup>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
