import React from "react";
import { FlatList } from 'react-native';
import ShoppingListItem from "./ShoppingListItem";

export type ShoppingItem = { id: string; name: string };

const ShoppingList = ({ items, removeFromList }: { items: ShoppingItem[]; removeFromList: (idToDelete: string) => void }) =>
  (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({item}) => 
        <ShoppingListItem 
          item={item.name} 
          removeFromList={() => removeFromList(item.id)} 
        />}
    />
  )
  
export default ShoppingList;
