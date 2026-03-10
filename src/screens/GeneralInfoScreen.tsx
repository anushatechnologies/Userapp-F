import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const GeneralInfoScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>General Information</Text>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Terms")}
      >
        <Text>Terms & Conditions</Text>
      </Pressable>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Privacy")}
      >
        <Text>Privacy Policy</Text>
      </Pressable>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Help")}
      >
        <Text>Help & Support</Text>
      </Pressable>
    </View>
  );
};

export default GeneralInfoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },

  item: {
    padding: 18,
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    marginBottom: 12,
  },
});