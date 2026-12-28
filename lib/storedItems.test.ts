import { parseStoredItems, serializeItems } from "./storedItems";

describe("stored items", () => {
  it("keeps names, order and checkmarks", () => {
    const items = [
      { name: "milk", checked: true },
      { name: "eggs", checked: false },
      { name: "milk", checked: false },
    ];
    expect(parseStoredItems(serializeItems(items))).toEqual(items);
  });

  it("does not save the in-memory id", () => {
    const item = { id: "item-0", name: "milk", checked: true };
    expect(JSON.parse(serializeItems([item]))).toEqual([{ name: "milk", checked: true }]);
  });

  it("loads lists saved before checkmarks were stored", () => {
    expect(parseStoredItems('["milk","eggs"]')).toEqual([
      { name: "milk", checked: false },
      { name: "eggs", checked: false },
    ]);
  });

  it("returns an empty list when nothing is saved", () => {
    expect(parseStoredItems(null)).toEqual([]);
  });
});
