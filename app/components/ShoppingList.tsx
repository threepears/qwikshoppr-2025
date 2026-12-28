import React, { memo } from "react";
import { FlatList } from 'react-native';
import ShoppingListItem from "./ShoppingListItem";
import type { StoredItem } from "@/lib/storedItems";

export type ShoppingItem = StoredItem & { id: string };

type ShoppingListProps = {
  items: ShoppingItem[];
  removeFromList: (idToDelete: string) => void;
  toggleChecked: (idToToggle: string) => void;
};

const ShoppingList = ({ items, removeFromList, toggleChecked }: ShoppingListProps) =>
  (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({item}) => 
        <ShoppingListItem 
          item={item.name} 
          checked={item.checked}
          toggleChecked={() => toggleChecked(item.id)}
          removeFromList={() => removeFromList(item.id)} 
        />}
    />
  )
  
export default memo(ShoppingList);
