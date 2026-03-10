import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const previousOrders = [
  "Milk",
  "Eggs",
  "Bread",
  "Tomatoes",
  "Shampoo",
];

const OrderAgainScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Again 🔄</Text>

      <FlatList
        data={previousOrders}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default OrderAgainScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5E6C5",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3,
  },
  cardText: {
    fontWeight: "600",
  },
});