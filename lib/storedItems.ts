export type StoredItem = { name: string; checked: boolean };

export const serializeItems = (items: StoredItem[]): string =>
  JSON.stringify(items.map(({ name, checked }) => ({ name, checked })));

/** Lists saved before checkmarks were stored are plain string arrays, so both shapes are accepted. */
export const parseStoredItems = (json: string | null): StoredItem[] => {
  if (!json) return [];
  const stored: (string | StoredItem)[] = JSON.parse(json);
  return stored.map((item) =>
    typeof item === "string"
      ? { name: item, checked: false }
      : { name: item.name, checked: item.checked === true }
  );
};
