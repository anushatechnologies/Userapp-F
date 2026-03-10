import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const WishlistScreen = () => {
  const { wishlist } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wishlist ❤️</Text>

      <FlatList
        data={wishlist}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items in wishlist
          </Text>
        }
      />
    </View>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f6f7fb",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  empty: {
    textAlign: "center",
    marginTop: 100,
    color: "#777",
  },
});