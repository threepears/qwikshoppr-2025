import React, { useCallback, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Header, Input } from "@rn-vui/base";
import ShoppingList, { type ShoppingItem } from "@/components/ShoppingList";
import RecordButton from "@/components/RecordButton";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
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

export default function Index() {
  const [itemListText, setItemListText] = useState<string>("");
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
    const newItems = parseItemNames(text).map((name) => withId({ name, checked: false }));
    await updateItems((current) => current.concat(newItems));
  }

  const { recording, transcript, start, stop } = useVoiceRecorder(createList);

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
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
          <Header
            centerComponent={<Text style={styles.headerText}>QwikShoppr</Text>}
            containerStyle={styles.header}
          />

          <View style={styles.listArea}>
            <Image source={CartImage} resizeMode="contain" style={styles.cartImage} />
            <ShoppingList items={items} removeFromList={removeFromList} toggleChecked={toggleChecked}></ShoppingList>
          </View>

          <SafeAreaView style={styles.footerInput} edges={["bottom"]}>
            <Input
              placeholder="Type Here..."
              renderErrorMessage={false}
              inputContainerStyle={{borderBottomWidth:0}}
              containerStyle={styles.textInput}
              editable={!recording}
              onChangeText={setItemListText}
              onSubmitEditing={() => {
                setItemListText("");
                createList(itemListText);
              }}
              value={transcript || itemListText}
            />
            <RecordButton recording={recording} onPress={() => (recording ? stop() : start())} />
          </SafeAreaView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // Sits behind the list, centered between the header and footer
  cartImage: {
    height: "100%",
    left: "20%",
    position: "absolute",
    width: "60%",
  },
  container: {
    backgroundColor: "#2d4f20",
    flex: 1,
  },
  footerInput: {
    backgroundColor: "#4d9900",
    backgroundImage:
      "linear-gradient(to bottom, #4d9900 0%,#336600 100%)" /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */,
    gap: 10,
    padding: 10,
  },
  header: {
    backgroundColor: "#4d9900",
    borderBottomWidth: 0,
    paddingBottom: 14,
    paddingTop: 0,
    backgroundImage:
      "linear-gradient(to bottom, #4d9900 0%,#336600 100%)" /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */,
  },
  headerText: {
    color: "#fff",
    fontFamily: "Verdana",
    fontSize: 22,
    fontWeight: "bold",
    textShadowColor: "#336600",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  listArea: {
    flex: 1,
  },
  textInput: {
    backgroundColor: "#fff",
    borderRadius: 6,
    width: "100%",
  },
});
