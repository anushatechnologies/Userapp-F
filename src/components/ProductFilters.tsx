import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const FilterButton = ({ label }: any) => (
  <Pressable style={styles.btn}>
    <Text>{label}</Text>
    <Ionicons name="chevron-down" size={14} />
  </Pressable>
);

const ProductFilters = () => {
  return (
    <View style={styles.container}>
      <FilterButton label="Filters" />
      <FilterButton label="Sort" />
      <FilterButton label="Price" />
    </View>
  );
};

export default ProductFilters;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    padding: 10,
    backgroundColor: "#fff",
  },

  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    borderRadius: 10,
  },
});