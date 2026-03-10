import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color="#777"
      />

      <TextInput
        placeholder="Search 'milk'"
        style={styles.input}
      />

      <Ionicons
        name="mic"
        size={20}
        color="#777"
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: -10,
    padding: 12,
    borderRadius: 14,
  },

  input: {
    flex: 1,
    marginHorizontal: 10,
  },
});