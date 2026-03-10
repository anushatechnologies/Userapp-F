import React from "react";
import { View, StyleSheet, Image, ActivityIndicator } from "react-native";

const AppLoader = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/company-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <ActivityIndicator size="large" color="#0A8754" />
    </View>
  );
};

export default AppLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },
});