import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BUTTON_COLOR_IDS, BUTTON_COLORS, type ButtonColorId, DEFAULT_BUTTON_COLOR } from "@/lib/buttonColors";
import { COLOR_SCHEMES, DEFAULT_SCHEME, SCHEME_IDS, type SchemeId } from "@/lib/colorSchemes";

/** One of a fixed set of options, saved on the device. It is null until loaded. */
const useSavedChoice = <T extends string>(storageKey: string, options: T[], defaultOption: T) => {
  const [choice, setChoice] = useState<T | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      // Anything missing or unrecognized goes back to the default
      .then((stored) => setChoice(options.find((option) => option === stored) ?? defaultOption))
      .catch((error) => {
        console.error(`Error loading ${storageKey}:`, error);
        setChoice(defaultOption);
      });
  }, [storageKey, options, defaultOption]);

  const changeChoice = (option: T) => {
    setChoice(option);
    AsyncStorage.setItem(storageKey, option).catch((error) =>
      console.error(`Error saving ${storageKey}:`, error)
    );
  };

  return [choice, changeChoice] as const;
};

const ColorSchemeContext = createContext({
  schemeId: DEFAULT_SCHEME,
  setSchemeId: (_id: SchemeId) => {},
  buttonColorId: DEFAULT_BUTTON_COLOR,
  setButtonColorId: (_id: ButtonColorId) => {},
});

/** Loads the saved color scheme and button color, and shares them with every page. */
export const ColorSchemeProvider = ({ children }: { children: ReactNode }) => {
  const [schemeId, setSchemeId] = useSavedChoice("colorScheme", SCHEME_IDS, DEFAULT_SCHEME);
  const [buttonColorId, setButtonColorId] = useSavedChoice("buttonColor", BUTTON_COLOR_IDS, DEFAULT_BUTTON_COLOR);

  // Waiting avoids a flash of the default colors before the chosen ones appear
  if (schemeId === null || buttonColorId === null) return null;

  return (
    <ColorSchemeContext value={{ schemeId, setSchemeId, buttonColorId, setButtonColorId }}>
      {children}
    </ColorSchemeContext>
  );
};

/** The chosen colors, plus what's needed to change them. */
export const useColorScheme = () => {
  const choices = useContext(ColorSchemeContext);
  return {
    ...choices,
    colors: COLOR_SCHEMES[choices.schemeId],
    buttonColors: BUTTON_COLORS[choices.buttonColorId],
  };
};
