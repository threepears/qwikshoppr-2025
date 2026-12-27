// Splits on "next" only as a whole word, so "nextera" is left alone
export const parseItemNames = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/\bnext\b/)
    .map((name) => name.trim())
    .filter(Boolean);
