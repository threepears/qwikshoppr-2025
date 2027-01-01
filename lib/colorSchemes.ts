type SchemeColors = {
  name: string;
  background: string; // Behind the list and settings, and the square shown for this scheme
  bar: string; // Header and footer
  titleShadow: string;
  gear: string;
  pale: string; // Back arrow and small text on the background
  cart: string;
  checkedRow: string;
  checkmark: string;
};

// Each scheme follows the same pattern of light and dark shades as the original green
export const COLOR_SCHEMES = {
  green: {
    name: "Green",
    background: "#3f6b2e",
    bar: "#28431b",
    titleShadow: "#1a3311",
    gear: "#9eb495",
    pale: "#e6f2dc",
    cart: "#203a16",
    checkedRow: "#97a690",
    checkmark: "#008000",
  },
  red: {
    name: "Red",
    background: "#8a2e2e",
    bar: "#4a1616",
    titleShadow: "#350d0d",
    gear: "#c79a9a",
    pale: "#f7e2e2",
    cart: "#4a1414",
    checkedRow: "#b39393",
    checkmark: "#a31d1d",
  },
  blue: {
    name: "Blue",
    background: "#2e5480",
    bar: "#1b3452",
    titleShadow: "#11243d",
    gear: "#95a8bf",
    pale: "#dce8f5",
    cart: "#162c47",
    checkedRow: "#909eae",
    checkmark: "#1b5599",
  },
  orange: {
    name: "Orange",
    background: "#b35a14",
    bar: "#73380a",
    titleShadow: "#522706",
    gear: "#dcb391",
    pale: "#fbe8d6",
    cart: "#5e2d08",
    checkedRow: "#b8a08c",
    checkmark: "#a84f08",
  },
  purple: {
    name: "Purple",
    background: "#5f3a80",
    bar: "#3b2152",
    titleShadow: "#28143a",
    gear: "#ad9abf",
    pale: "#ece0f5",
    cart: "#321a47",
    checkedRow: "#9f92ac",
    checkmark: "#682c96",
  },
} satisfies Record<string, SchemeColors>;

export type SchemeId = keyof typeof COLOR_SCHEMES;
export const SCHEME_IDS = Object.keys(COLOR_SCHEMES) as SchemeId[];
export const DEFAULT_SCHEME: SchemeId = "green";
