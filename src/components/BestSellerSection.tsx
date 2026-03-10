import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import { useCart } from "../context/CartContext";

const bestSellers = [
  {
    id: "1",
    name: "Fresh Tomatoes 1kg",
    price: 40,
    image: require("../../assets/images/products/tomato.png"),
  },
  {
    id: "2",
    name: "Basmati Rice 5kg",
    price: 499,
    image: require("../../assets/images/products/rice.png"),
  },
  {
    id: "3",
    name: "Sunflower Oil 1L",
    price: 150,
    image: require("../../assets/images/products/oil.png"),
  },
  {
    id: "4",
    name: "Fresh Milk 1L",
    price: 60,
    image: require("../../assets/images/products/milk.png"),
  },
];

const BestSellerSection = () => {
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();

  const renderItem = ({ item }: any) => {
    const cartItem = cart.find((c) => c.id === item.id);

    return (
      <View style={styles.card}>
        <Image source={item.image} style={styles.image} />

        <Text numberOfLines={2} style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>₹{item.price}</Text>

        {!cartItem ? (
          <Pressable
            style={styles.addBtn}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.addText}>Add</Text>
          </Pressable>
        ) : (
          <View style={styles.qtyContainer}>
            <Pressable onPress={() => decreaseQty(item.id)}>
              <Text style={styles.qtyBtn}>-</Text>
            </Pressable>

            <Text style={styles.qty}>{cartItem.quantity}</Text>

            <Pressable onPress={() => increaseQty(item.id)}>
              <Text style={styles.qtyBtn}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={bestSellers}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default BestSellerSection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
  },

  card: {
    width: 150,
    marginRight: 14,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 12,
    elevation: 6,
  },

  image: {
    width: "100%",
    height: 110,
    resizeMode: "contain",
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
    minHeight: 35,
  },

  price: {
    color: "#0A8754",
    fontWeight: "700",
    marginTop: 4,
  },

  addBtn: {
    backgroundColor: "#0A8754",
    marginTop: 10,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },

  addText: {
    color: "#fff",
    fontWeight: "600",
  },

  qtyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    backgroundColor: "#e9f7f1",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  qtyBtn: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A8754",
  },

  qty: {
    fontWeight: "700",
    fontSize: 15,
  },
});