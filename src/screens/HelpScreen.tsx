import React from "react";
import { View, Text, StyleSheet } from "react-native";

const HelpScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help & Support</Text>
      <Text style={styles.text}>
        For any support, contact:
      </Text>
      <Text style={styles.text}>
        support@anushabazaar.com
      </Text>
      <Text style={styles.text}>
        +91 98765 43210
      </Text>
    </View>
  );
};

export default HelpScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 15 },
  text: { fontSize: 14, marginBottom: 8 },
});