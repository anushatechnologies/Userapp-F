import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useCart } from "../context/CartContext";

const CheckoutScreen = ({ navigation }: any) => {
  const { total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const placeOrder = () => {
    setLoading(true);

    setTimeout(() => {
      clearCart();
      setLoading(false);
      Alert.alert("Success 🎉", "Order placed!");
      navigation.popToTop();
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirm Order</Text>
      <Text style={styles.total}>
        Total: ₹{total.toFixed(2)}
      </Text>

      <Pressable
        style={styles.btn}
        onPress={placeOrder}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>
            Place Order
          </Text>
        )}
      </Pressable>
    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  total: {
    fontSize: 18,
    textAlign: "center",
    marginVertical: 20,
  },
  btn: {
    backgroundColor: "#0A8754",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
  },
});