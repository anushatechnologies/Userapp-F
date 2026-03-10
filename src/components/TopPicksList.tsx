import React from "react";
import { View, Text, Image, StyleSheet, FlatList } from "react-native";
import { products } from "../data/homeData";
import ProductCard from "./ProductCard";

const TopPicksList = ({ filter }: any) => {
  const filtered =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <FlatList
      data={filtered}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ProductCard product={item} />}
      contentContainerStyle={{ paddingLeft: 18 }}
    />
  );
};

export default TopPicksList;

const styles = StyleSheet.create({
  card: {
    width: 140,
    backgroundColor: "#fff",
    marginRight: 15,
    borderRadius: 16,
    padding: 12,
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: "center",
    resizeMode: "contain",
  },
  name: {
    fontWeight: "600",
    marginTop: 8,
  },
  price: {
    color: "#0A8754",
    marginTop: 4,
  },
});