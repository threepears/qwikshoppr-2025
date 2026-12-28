import React, { useEffect, useRef, useState } from "react";
// import { MMKV } from 'react-native-mmkv';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Dimensions,
  StyleSheet,
  Text,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Header, Input } from "@rn-vui/base";
import ShoppingList, { type ShoppingItem } from "./components/ShoppingList";
import RecordButton from "@/components/RecordButton";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
import { parseItemNames } from "@/lib/parseItems";
import { parseStoredItems, serializeItems, type StoredItem } from "@/lib/storedItems";

const { width, height } = Dimensions.get("window");
const CartImage = require("@/assets/images/cart-icon.png");
// const storage = new MMKV()
// const storage = createAsyncStorage("appDB");
// console.log("STORAGE?????", storage)
// async function demo() {
//   await storage.setItem("userToken", "abc123");

//   const token = await storage.getItem("userToken");
//   console.log("Stored token:", token); // abc123

//   await storage.removeItem("userToken");
// }

// IDs only need to be unique while the app is running, so they are not saved
let nextItemId = 0;
const withId = (item: StoredItem): ShoppingItem => ({ id: `item-${nextItemId++}`, ...item });

const getLocalStorageItems = async () => {
  const stored = await AsyncStorage.getItem("groceries");
  console.log("STORED", stored)
  return parseStoredItems(stored).map(withId);
}

export default function Index() {
  // let localItems: string[] = [];
  // const stored = await storage.getItem("groceries");
  // console.log("STORED", stored)
  // if (stored) {
  //   localItems = JSON.parse(stored);
  // }

  

  const [itemListText, setItemListText] = useState<string>("");
  const [items, setItems] = useState<ShoppingItem[]>([]);
  // Always the latest list, so changes that happen close together build on each other
  const latestItems = useRef<ShoppingItem[]>([]);

  const showItems = (newItems: ShoppingItem[]) => {
    latestItems.current = newItems;
    setItems(newItems);
  };

  const updateItems = async (change: (current: ShoppingItem[]) => ShoppingItem[]) => {
    showItems(change(latestItems.current));
    try {
      await AsyncStorage.setItem("groceries", serializeItems(latestItems.current));
    } catch (error) {
      console.error("Error saving list:", error);
    }
  };

  useEffect(() => {
    console.log("INSIDE THE USE EFFECT")
    // const itemList = itemListText ? itemListText.toLowerCase().split("next") : [];
    // const finalList = itemList.map((item) => item.trim());

    // setItems(finalList);
    const fetchData = async () => {
      try {
        const localItems = await getLocalStorageItems()
        showItems(localItems);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  // }, [itemListText]);
  }, []);

  const MyCustomTitle = () => <Text style={styles.headerText}>QwikShoppr</Text>;

  const createList = async (text: string) => {
    console.log("NEW ITEMS TO ADD", text);
    const newItems = parseItemNames(text).map((name) => withId({ name, checked: false }));
    await updateItems((current) => current.concat(newItems));
  }

  const { recording, transcript, start, stop } = useVoiceRecorder(createList);

  const removeFromList = async (idToDelete: string) => {
    console.log("REMOVING ITEM", idToDelete);
    setItemListText("");
    await updateItems((current) => current.filter((item) => item.id !== idToDelete));
  }

  const toggleChecked = (idToToggle: string) =>
    updateItems((current) =>
      current.map((item) => (item.id === idToToggle ? { ...item, checked: !item.checked } : item))
    );

  console.log("ITEMS", items);
  console.log("TEXT", itemListText);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
          <Header
            centerComponent={<MyCustomTitle />}
            containerStyle={styles.header}
          />

          <ShoppingList items={items} removeFromList={removeFromList} toggleChecked={toggleChecked}></ShoppingList>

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
  backgroundImage: {
    // backgroundPosition: "center",
    flex: 1,
    // height: height,
    // width: width,
    // resizeMode: "contain", // Cover the entire area, potentially cropping the image
    justifyContent: "center", // Center content vertically
    // alignItems: "center",
    // position: "static",
    //   width: 280,
    // alignItems: "center",
    // justifyContent: "center",
    //   padding: 30,
  },
  container: {
    backgroundImage: `url(${CartImage})`,
    // backgroundImage:
    //   "url('http://localhost:8081/assets/?unstable_path=.%2Fassets%2Fimages/cart-icon.png')",
    backgroundColor: "#2d4f20",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    flex: 1,
  },
  footerInput: {
    backgroundColor: "#4d9900",
    backgroundImage:
      "linear-gradient(to bottom, #4d9900 0%,#336600 100%)" /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */,
    filter:
      "progid:DXImageTransform.Microsoft.gradient( startColorstr='#4d9900', endColorstr='#336600',GradientType=0 )",
    gap: 10,
    padding: 10,
  },
  header: {
    backgroundColor: "#4d9900",
    borderBottomWidth: 0,
    paddingBottom: 14,
    paddingTop: 0,
    // backgroundImage:
    //   "-moz-linear-gradient(top, #4d9900 0%, #336600 100%)" /* FF3.6-15 */,
    // backgroundColor:
    //   "-webkit-linear-gradient(top, #4d9900 0%,#336600 100%)" /* Chrome10-25,Safari5.1-6 */,
    backgroundImage:
      "linear-gradient(to bottom, #4d9900 0%,#336600 100%)" /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */,
    filter:
      "progid:DXImageTransform.Microsoft.gradient( startColorstr='#4d9900', endColorstr='#336600',GradientType=0 )",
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
  listItem: {
    width: "100%",
  },
  textInput: {
    backgroundColor: "#fff",
    borderRadius: 6,
    width: "100%",
  },
  text: {
    color: "#fff",
  },
});
