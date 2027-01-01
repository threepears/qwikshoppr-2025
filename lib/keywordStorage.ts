import AsyncStorage from "@react-native-async-storage/async-storage";
import { cleanKeyword, DEFAULT_KEYWORD } from "@/lib/parseItems";

/** The word that separates items when a recording is turned into a list. */
export const loadKeyword = async (): Promise<string> => {
  try {
    return cleanKeyword(await AsyncStorage.getItem("keyword"));
  } catch (error) {
    console.error("Error loading keyword:", error);
    return DEFAULT_KEYWORD;
  }
};

export const saveKeyword = async (text: string) => {
  try {
    await AsyncStorage.setItem("keyword", cleanKeyword(text));
  } catch (error) {
    console.error("Error saving keyword:", error);
  }
};
