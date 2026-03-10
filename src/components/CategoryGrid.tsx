import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import { categories } from "../data/homeData";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const CategoryGrid = () => {
  const navigation: any = useNavigation();

  const renderItem = ({ item }: any) => {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && { transform: [{ scale: 0.96 }] },
        ]}
        onPress={() =>
          navigation.navigate("CategoryProducts", { category: item })
        }
      >
        <View style={styles.iconWrapper}>
          <Ionicons name={item.icon} size={20} color="#0A8754" />
        </View>

        <Image source={item.image} style={styles.image} />

        <Text style={styles.name}>{item.name}</Text>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={categories}
      numColumns={3}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      scrollEnabled={false}
      columnWrapperStyle={{ justifyContent: "space-between" }}
      contentContainerStyle={{ paddingHorizontal: 18 }}
    />
  );
};

export default CategoryGrid;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    marginBottom: 18,
    width: "30%",
    elevation: 5,
  },

  iconWrapper: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#e9f7f1",
    padding: 6,
    borderRadius: 20,
  },

  image: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginBottom: 10,
  },

  name: {
    fontWeight: "600",
    fontSize: 13,
    textAlign: "center",
  },
});