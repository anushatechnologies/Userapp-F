import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const products = [
  "Premium Rice",
  "Organic Apples",
  "Face Cream",
  "Bluetooth Headphones",
  "Dry Fruits",
];

const TopPicksScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Top Picks For You ⭐</Text>

      <FlatList
        data={products}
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

export default TopPicksScreen;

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