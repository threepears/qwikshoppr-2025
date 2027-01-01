export const DEFAULT_KEYWORD = "next";

/** Tidies what was typed as the keyword. Leaving it blank goes back to the default. */
export const cleanKeyword = (text: string | null): string =>
  (text ?? "").trim().replace(/\s+/g, " ").toLowerCase() || DEFAULT_KEYWORD;

// Unlike \b, this counts accented letters as part of a word
const LETTER = "[\\w\\u00C0-\\u024F]";

/** Splits on the keyword only as a whole word, so with "next", "nextera" is left alone. */
export const parseItemNames = (text: string, keyword = DEFAULT_KEYWORD): string[] => {
  // The keyword can be anything the user types, so symbols like "." or "+" must not act as regex
  const literal = cleanKeyword(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
  return text
    .toLowerCase()
    .split(new RegExp(`(?<!${LETTER})${literal}(?!${LETTER})`))
    .map((name) => name.trim())
    .filter(Boolean);
};
