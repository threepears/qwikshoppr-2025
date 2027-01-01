import { StyleSheet, View } from "react-native";
import ColorChoices from "@/components/ColorChoices";
import ScreenHeader from "@/components/ScreenHeader";
import { SettingsGroup } from "@/components/SettingsList";
import { useColorScheme } from "@/hooks/useColorScheme";
import { COLOR_SCHEMES, SCHEME_IDS } from "@/lib/colorSchemes";

const CHOICES = SCHEME_IDS.map((id) => ({ id, name: COLOR_SCHEMES[id].name, color: COLOR_SCHEMES[id].background }));

export default function ColorScheme() {
  const { colors, schemeId, setSchemeId } = useColorScheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Color Scheme" backTo="/settings" />
      <SettingsGroup>
        <ColorChoices choices={CHOICES} selected={schemeId} onSelect={setSchemeId} />
      </SettingsGroup>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
