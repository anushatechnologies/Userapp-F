import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

type Props = {
  title: string;
};

const TopBar = ({ title }: Props) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} />
      </Pressable>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.icons}>
        <Ionicons name="search-outline" size={22} />
        <Ionicons name="share-social-outline" size={22} />
      </View>
    </View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#fff",
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  icons: {
    flexDirection: "row",
    gap: 15,
  },
});