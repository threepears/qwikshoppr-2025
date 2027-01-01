import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import ScreenHeader from "@/components/ScreenHeader";
import { SettingsGroup } from "@/components/SettingsList";
import { useColorScheme } from "@/hooks/useColorScheme";
import { loadKeyword, saveKeyword } from "@/lib/keywordStorage";
import { DEFAULT_KEYWORD } from "@/lib/parseItems";

export default function SeparatorWord() {
  const { colors } = useColorScheme();
  const [keyword, setKeyword] = useState<string | null>(null); // null until loaded

  useEffect(() => {
    loadKeyword().then(setKeyword);
  }, []);

  // Saved on every change, so it doesn't matter how the page is left
  const changeKeyword = (text: string) => {
    setKeyword(text);
    saveKeyword(text);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Separator Word" backTo="/settings" />
      {keyword !== null && (
        <SettingsGroup>
          <TextInput
            aria-label="Separator word"
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus
            clearButtonMode="while-editing"
            maxLength={30}
            onChangeText={changeKeyword}
            onSubmitEditing={() => router.dismissTo("/settings")}
            placeholder={DEFAULT_KEYWORD}
            placeholderTextColor="#c7c7cc"
            returnKeyType="done"
            style={styles.input}
            value={keyword}
          />
        </SettingsGroup>
      )}
      <Text style={[styles.help, { color: colors.pale }]}>
        Choose a word to place between items while recording. Leave it blank to use the default word “{DEFAULT_KEYWORD}”.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  help: {
    fontSize: 13,
    lineHeight: 19,
    marginHorizontal: 32,
    marginTop: 8,
  },
  input: {
    color: "#3a3a3c",
    fontSize: 17,
    height: 50,
    paddingHorizontal: 16,
  },
});
