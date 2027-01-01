type ButtonColors = {
  name: string;
  // The button fades from dark (top) to light (bottom), and its stroke does the reverse
  dark: string;
  middle: string; // Also the square shown for this color
  light: string;
  // While recording, a glow pulses on top of this, brightest in its center
  recording: string;
  glowCenter: string;
  glow: string;
  glowEdge: string;
};

// Every color follows the pattern of the original red, and is dark enough for white text
export const BUTTON_COLORS = {
  red: {
    name: "Red",
    dark: "#660000",
    middle: "#800000",
    light: "#8c0000",
    recording: "#c40000",
    glowCenter: "#ff4d40",
    glow: "#ff1a1a",
    glowEdge: "#e60000",
  },
  goldenrod: {
    name: "Goldenrod",
    dark: "#8f6a0c",
    middle: "#a87d0c",
    light: "#b8860b",
    recording: "#a0760b",
    glowCenter: "#d49b18",
    glow: "#c89010",
    glowEdge: "#b8860b",
  },
  orange: {
    name: "Orange",
    dark: "#8f3f00",
    middle: "#a84b00",
    light: "#b85200",
    recording: "#c95a00",
    glowCenter: "#f27a1a",
    glow: "#e86a00",
    glowEdge: "#d96200",
  },
  blue: {
    name: "Blue",
    dark: "#0a2f66",
    middle: "#0d397d",
    light: "#0f4391",
    recording: "#1553b5",
    glowCenter: "#4a8df5",
    glow: "#1f6fe6",
    glowEdge: "#185fcc",
  },
  green: {
    name: "Green",
    dark: "#0f4d1a",
    middle: "#135c20",
    light: "#176b26",
    recording: "#1b8030",
    glowCenter: "#3ab555",
    glow: "#22a03c",
    glowEdge: "#1c8f34",
  },
} satisfies Record<string, ButtonColors>;

export type ButtonColorId = keyof typeof BUTTON_COLORS;
export const BUTTON_COLOR_IDS = Object.keys(BUTTON_COLORS) as ButtonColorId[];
export const DEFAULT_BUTTON_COLOR: ButtonColorId = "red";
