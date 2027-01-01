import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useFocusEffect } from "expo-router";
import ScreenHeader from "@/components/ScreenHeader";
import { SettingsGroup, SettingsRow } from "@/components/SettingsList";
import { useColorScheme } from "@/hooks/useColorScheme";
import { loadKeyword } from "@/lib/keywordStorage";

export default function Settings() {
  const { colors, buttonColors } = useColorScheme();
  const [keyword, setKeyword] = useState("");

  // Runs each time this page is shown, so a word that was just changed is up to date
  useFocusEffect(
    useCallback(() => {
      loadKeyword().then(setKeyword);
    }, [])
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Settings" backTo="/" />
      <SettingsGroup>
        <SettingsRow label="Separator Word" value={keyword} href="/separator-word" />
        <SettingsRow label="Color Scheme" color={colors.background} colorName={colors.name} href="/color-scheme" />
        <SettingsRow label="Button Color" color={buttonColors.middle} colorName={buttonColors.name} href="/button-color" />
      </SettingsGroup>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
