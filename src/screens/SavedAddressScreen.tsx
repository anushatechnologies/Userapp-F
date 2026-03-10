import React from "react";
import { View, Text, StyleSheet } from "react-native";

const SavedAddressScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Saved Address Screen</Text>
    </View>
  );
};

export default SavedAddressScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});