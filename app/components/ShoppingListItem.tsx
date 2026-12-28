import React from "react";
import { StyleSheet } from "react-native";
import { Button, ListItem } from "@rn-vui/base";
import { FontAwesome } from '@expo/vector-icons';

type ShoppingListItemProps = {
  item: string;
  checked: boolean;
  toggleChecked: () => void;
  removeFromList: () => void;
};

const ShoppingListItem = ({ item, checked, toggleChecked, removeFromList }: ShoppingListItemProps) => {
  return (
    <ListItem.Swipeable
      bottomDivider
      rightWidth={70}
      containerStyle={checked && {backgroundColor: "#97a690"}}
      rightContent={() => (
        <Button
          onPress={() => removeFromList()}
          style={styles.buttonItem}
          buttonStyle={{ minHeight: '100%', backgroundColor: 'red' }}
          containerStyle={{ height: '100%' }}
        >
          <FontAwesome name="trash" size={30} color="white" />
        </Button>
      )}
    >
      <ListItem.CheckBox
        checked={checked}
        containerStyle={checked && {backgroundColor: "#97a690"}}
        onPress={toggleChecked}
        iconType="material-community"
        checkedIcon="check-circle"
        size={36}
        uncheckedIcon="circle-outline"
        checkedColor="green"
      />
      <ListItem.Content>
        <ListItem.Title>{item}</ListItem.Title>
      </ListItem.Content>
      <ListItem.Chevron />
    </ListItem.Swipeable>
  );
};

const styles = StyleSheet.create({
  buttonItem: {
    height: '100%',
    width: 70,
  },
  listItem: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
})

export default ShoppingListItem;
