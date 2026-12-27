import { parseItemNames } from "./parseItems";

describe("parseItemNames", () => {
  it.each([
    ["a single item", "milk", ["milk"]],
    ["several items", "milk next eggs next bread", ["milk", "eggs", "bread"]],
    ["multi-word items", "peanut butter next brown rice", ["peanut butter", "brown rice"]],
    ["any capitalization", "Milk Next EGGS", ["milk", "eggs"]],
    ["duplicates", "milk next milk", ["milk", "milk"]],
    ["words that contain next", "nextera next context", ["nextera", "context"]],
    ["extra spaces and new lines", "  milk \n next\n eggs ", ["milk", "eggs"]],
    ["leading, trailing and repeated next", "next milk next next eggs next", ["milk", "eggs"]],
    ["only next", "next", []],
    ["empty text", "   ", []],
  ])("handles %s", (_name, text, expected) => {
    expect(parseItemNames(text)).toEqual(expected);
  });
});
