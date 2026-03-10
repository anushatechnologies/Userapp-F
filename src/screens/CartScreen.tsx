import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootStack";
import { useCart } from "../context/CartContext";

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Checkout"
>;

const CartScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { cart, increaseQty, decreaseQty } = useCart();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />

            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>

              <View style={styles.qtyContainer}>
                <Pressable onPress={() => decreaseQty(item.id)}>
                  <Text style={styles.qtyBtn}>−</Text>
                </Pressable>

                <Text style={styles.qtyText}>
                  {item.quantity}
                </Text>

                <Pressable onPress={() => increaseQty(item.id)}>
                  <Text style={styles.qtyBtn}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Your cart is empty 🛒
            </Text>
          </View>
        }
      />

      {cart.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>
            Total: ₹{totalPrice.toFixed(2)}
          </Text>

          <Pressable
            style={styles.checkoutBtn}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.checkoutText}>
              Proceed to Checkout
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7fb",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 16,
    elevation: 4,
  },

  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between",
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
  },

  price: {
    color: "#0A8754",
    fontWeight: "700",
    marginTop: 4,
  },

  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    backgroundColor: "#eafaf3",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    width: 120,
    justifyContent: "space-between",
  },

  qtyBtn: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A8754",
  },

  qtyText: {
    fontWeight: "700",
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },

  total: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  checkoutBtn: {
    backgroundColor: "#0A8754",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  emptyContainer: {
    marginTop: 100,
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
  },
});