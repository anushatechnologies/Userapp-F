import React from "react";
import { View, StyleSheet } from "react-native";

const SkeletonCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.image} />
      <View style={styles.text} />
      <View style={styles.textSmall} />
    </View>
  );
};

export default SkeletonCard;

const styles = StyleSheet.create({
  card: {
    width: 150,
    height: 180,
    backgroundColor: "#eee",
    borderRadius: 16,
    marginRight: 15,
    padding: 12,
  },

  image: {
    height: 90,
    backgroundColor: "#ddd",
    borderRadius: 10,
  },

  text: {
    height: 15,
    backgroundColor: "#ddd",
    marginTop: 10,
    borderRadius: 6,
  },

  textSmall: {
    height: 12,
    backgroundColor: "#ddd",
    marginTop: 6,
    borderRadius: 6,
    width: "60%",
  },
});