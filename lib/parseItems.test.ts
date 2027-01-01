import { cleanKeyword, parseItemNames } from "./parseItems";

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

describe("parseItemNames with a custom keyword", () => {
  it.each([
    ["splits on it instead of next", "milk house next eggs", "house", ["milk", "next eggs"]],
    ["ignores its capitalization", "milk house eggs", "House", ["milk", "eggs"]],
    ["only matches whole words", "household cleaner house eggs", "house", ["household cleaner", "eggs"]],
    ["treats symbols literally", "milk a.b eggs axb bread", "a.b", ["milk", "eggs axb bread"]],
    ["supports accented letters", "leche así pan asíx", "así", ["leche", "pan asíx"]],
    ["supports more than one word", "milk and  then eggs", "and then", ["milk", "eggs"]],
    ["falls back to next when blank", "milk next eggs", "  ", ["milk", "eggs"]],
  ])("%s", (_name, text, keyword, expected) => {
    expect(parseItemNames(text, keyword)).toEqual(expected);
  });
});

describe("cleanKeyword", () => {
  it.each([
    [null, "next"],
    ["", "next"],
    ["  House ", "house"],
    ["and   then", "and then"],
  ])("turns %j into %j", (text, expected) => {
    expect(cleanKeyword(text)).toBe(expected);
  });
});
