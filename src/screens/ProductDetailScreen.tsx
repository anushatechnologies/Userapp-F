import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";

const ProductDetailScreen = ({ route }: any) => {
  const { product } = route.params;

  const { cart, addToCart, increaseQty, decreaseQty } = useCart();

  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={product.image} style={styles.image} />
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>₹{product.price}</Text>

          <Text style={styles.description}>
            Premium quality product. Freshly packed and delivered to your
            doorstep. Best quality guaranteed.
          </Text>

          {/* Add to Cart */}
          {!cartItem ? (
            <Pressable
              style={styles.addBtn}
              onPress={() => addToCart(product)}
            >
              <Text style={styles.addText}>Add to Cart</Text>
            </Pressable>
          ) : (
            <View style={styles.qtyContainer}>
              <Pressable onPress={() => decreaseQty(product.id)}>
                <Text style={styles.qtyBtn}>-</Text>
              </Pressable>

              <Text style={styles.qty}>{cartItem.quantity}</Text>

              <Pressable onPress={() => increaseQty(product.id)}>
                <Text style={styles.qtyBtn}>+</Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7fb",
  },

  imageContainer: {
    backgroundColor: "#fff",
    padding: 30,
    alignItems: "center",
  },

  image: {
    width: 220,
    height: 220,
    resizeMode: "contain",
  },

  infoContainer: {
    backgroundColor: "#fff",
    marginTop: 10,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
  },

  price: {
    fontSize: 18,
    color: "#0A8754",
    fontWeight: "700",
    marginTop: 6,
  },

  description: {
    marginTop: 15,
    color: "#555",
    lineHeight: 20,
  },

  addBtn: {
    backgroundColor: "#0A8754",
    marginTop: 25,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  addText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  qtyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    backgroundColor: "#e9f7f1",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 25,
  },

  qtyBtn: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0A8754",
  },

  qty: {
    fontSize: 18,
    fontWeight: "700",
  },
});