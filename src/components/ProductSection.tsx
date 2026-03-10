import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";

const products = [
  { id: "1", name: "Premium Rice", price: "₹120" },
  { id: "2", name: "Organic Apples", price: "₹180" },
  { id: "3", name: "Face Cream", price: "₹299" },
];

const ProductSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Top Picks</Text>

      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.imagePlaceholder} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>ADD</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default ProductSection;

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    paddingLeft: 16,
  },
  heading: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    marginBottom: 15,
  },
  card: {
    width: 140,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    marginRight: 15,
    elevation: 6,
  },
  imagePlaceholder: {
    height: 80,
    backgroundColor: "#F2F2F2",
    borderRadius: 15,
    marginBottom: 10,
  },
  name: {
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
  },
  price: {
    fontSize: 14,
    fontFamily: "Poppins_600SemiBold",
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#0A8754",
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Poppins_600SemiBold",
  },
});