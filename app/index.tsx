import React, { useCallback, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Image,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { useIsFocused } from "expo-router";
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import ShoppingList, { type ShoppingItem } from "@/components/ShoppingList";
import ScreenHeader from "@/components/ScreenHeader";
import RecordButton from "@/components/RecordButton";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
import { loadKeyword } from "@/lib/keywordStorage";
import { parseItemNames } from "@/lib/parseItems";
import { parseStoredItems, serializeItems, type StoredItem } from "@/lib/storedItems";

const CartImage = require("@/assets/images/cart-icon.png");

// IDs only need to be unique while the app is running, so they are not saved
let nextItemId = 0;
const withId = (item: StoredItem): ShoppingItem => ({ id: `item-${nextItemId++}`, ...item });

const getLocalStorageItems = async () => {
  const stored = await AsyncStorage.getItem("groceries");
  return parseStoredItems(stored).map(withId);
}

// iOS reserves 34 at the bottom, but its swipe bar only fills about the lowest 13, so the button can
// sit a little inside that space. Android's navigation buttons can fill theirs, so stay above it.
const footerSpace = (bottomInset: number) =>
  Math.max(Platform.OS === "ios" ? bottomInset - 12 : bottomInset + 10, 20);

export default function Index() {
  const insets = useSafeAreaInsets();
  const { colors } = useColorScheme();
  const [items, setItems] = useState<ShoppingItem[]>([]);
  // Always the latest list, so changes that happen close together build on each other
  const latestItems = useRef<ShoppingItem[]>([]);

  const showItems = useCallback((newItems: ShoppingItem[]) => {
    latestItems.current = newItems;
    setItems(newItems);
  }, []);

  const updateItems = useCallback(async (change: (current: ShoppingItem[]) => ShoppingItem[]) => {
    showItems(change(latestItems.current));
    try {
      await AsyncStorage.setItem("groceries", serializeItems(latestItems.current));
    } catch (error) {
      console.error("Error saving list:", error);
    }
  }, [showItems]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const localItems = await getLocalStorageItems()
        showItems(localItems);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [showItems]);

  const createList = async (text: string) => {
    const keyword = await loadKeyword(); // Can be changed in Settings
    const newItems = parseItemNames(text, keyword).map((name) => withId({ name, checked: false }));
    await updateItems((current) => current.concat(newItems));
  }

  const { recording, start, stop } = useVoiceRecorder(createList);

  // Leaving this screen stops the recording, and whatever was heard is still added to the list.
  // Watching both values also covers a recording that only begins after the screen was left.
  const isFocused = useIsFocused();
  useEffect(() => {
    if (recording && !isFocused) stop();
  }, [recording, isFocused, stop]);

  // These stay the same between renders, so ShoppingList only redraws when the items change
  const removeFromList = useCallback(
    (idToDelete: string) =>
      updateItems((current) => current.filter((item) => item.id !== idToDelete)),
    [updateItems]
  );

  const toggleChecked = useCallback(
    (idToToggle: string) =>
      updateItems((current) =>
        current.map((item) => (item.id === idToToggle ? { ...item, checked: !item.checked } : item))
      ),
    [updateItems]
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["left", "right"]}>
          <ScreenHeader />

          <View style={styles.listArea}>
            <Image source={CartImage} resizeMode="contain" tintColor={colors.cart} style={styles.cartImage} />
            <ShoppingList items={items} removeFromList={removeFromList} toggleChecked={toggleChecked}></ShoppingList>
          </View>

          <View style={[styles.footer, { backgroundColor: colors.bar, paddingBottom: footerSpace(insets.bottom) }]}>
            <RecordButton recording={recording} onPress={() => (recording ? stop() : start())} />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // Sits behind the list, centered between the header and footer
  cartImage: {
    height: "100%",
    left: "20%",
    opacity: 0.3,
    position: "absolute",
    width: "60%",
  },
  container: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: 30, // Keeps the button clear of the screen's rounded corners
    paddingTop: 20,
  },
  listArea: {
    flex: 1,
  },
});
