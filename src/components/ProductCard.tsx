import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }: any) => {

  const navigation = useNavigation<any>();

  const {
    cart,
    wishlist,
    addToCart,
    increaseQty,
    decreaseQty,
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  const cartItem = cart.find(
    (i) => i.id === product.id
  );

  const wishItem = wishlist.find(
    (i) => i.id === product.id
  );

  const toggleWishlist = () => {
    if (wishItem) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <View style={styles.card}>

      {/* WISHLIST */}
      <Pressable
        style={styles.wishlistIcon}
        onPress={toggleWishlist}
      >
        <Ionicons
          name={wishItem ? "heart" : "heart-outline"}
          size={20}
          color={wishItem ? "#FF3B30" : "#555"}
        />
      </Pressable>

      {/* PRODUCT IMAGE */}
      <Pressable
        onPress={() =>
          navigation.navigate("ProductDetail", { product })
        }
      >
        <Image
          source={product.image}
          style={styles.image}
        />
      </Pressable>

      {/* PRODUCT NAME */}
      <Text
        numberOfLines={2}
        style={styles.name}
      >
        {product.name}
      </Text>

      {/* PRICE */}
      <Text style={styles.price}>
        ₹{product.price}
      </Text>

      {/* ADD / QUANTITY */}
      {!cartItem ? (
        <Pressable
          style={styles.addBtn}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      ) : (
        <View style={styles.qtyContainer}>

          <Pressable
            style={styles.qtyBtnBox}
            onPress={() =>
              decreaseQty(product.id)
            }
          >
            <Text style={styles.qtyBtn}>-</Text>
          </Pressable>

          <Text style={styles.qty}>
            {cartItem.quantity}
          </Text>

          <Pressable
            style={styles.qtyBtnBox}
            onPress={() =>
              increaseQty(product.id)
            }
          >
            <Text style={styles.qtyBtn}>+</Text>
          </Pressable>

        </View>
      )}

    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 12,
    width: 160,
    marginBottom: 14,

    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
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
    minHeight: 36,
  },

  price: {
    color: "#0A8754",
    fontWeight: "700",
    marginTop: 4,
    fontSize: 15,
  },

  addBtn: {
    borderWidth: 1,
    borderColor: "#0A8754",
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },

  addText: {
    color: "#0A8754",
    fontWeight: "700",
    fontSize: 13,
  },

  qtyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    backgroundColor: "#E9F7F1",
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },

  qtyBtnBox: {
    paddingHorizontal: 6,
  },

  qtyBtn: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A8754",
  },

  qty: {
    fontWeight: "700",
    fontSize: 14,
  },

  wishlistIcon: {
    position: "absolute",
    right: 10,
    top: 10,
    zIndex: 10,
  },
});