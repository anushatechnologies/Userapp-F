import React, { useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  Text,
} from "react-native";
import TopBar from "../components/TopBar";
import ProductFilters from "../components/ProductFilters";
import ProductCard from "../components/ProductCard";
import { categoryData } from "../data/categoryData";

const CategoryProductsScreen = ({ route }: any) => {
  const { category } = route.params;

  const categoryKey = category as keyof typeof categoryData;

  const subCategories =
    categoryData[categoryKey]?.subCategories || [];

  const [selected, setSelected] = useState(
    subCategories.length ? subCategories[0].name : ""
  );

  const products =
    subCategories.find((s) => s.name === selected)?.products || [];

  return (
    <View style={{ flex: 1 }}>
      <TopBar title="Category" />

      <ProductFilters />

      <View style={styles.container}>
        {/* LEFT SIDEBAR */}
        <View style={styles.sidebar}>
          <FlatList
            data={subCategories}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.sideItem,
                  selected === item.name && styles.active,
                ]}
                onPress={() => setSelected(item.name)}
              >
                <Image
                  source={item.icon}
                  style={styles.icon}
                />
                <Text style={styles.text}>{item.name}</Text>
              </Pressable>
            )}
          />
        </View>

        {/* PRODUCTS */}
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard product={item} />
          )}
          contentContainerStyle={{ padding: 10 }}
        />
      </View>
    </View>
  );
};

export default CategoryProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
  },

  sidebar: {
    width: 100,
    backgroundColor: "#fff",
  },

  sideItem: {
    alignItems: "center",
    padding: 10,
  },

  active: {
    borderLeftWidth: 4,
    borderLeftColor: "#0A8754",
    backgroundColor: "#f1faf5",
  },

  icon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },

  text: {
    fontSize: 11,
    textAlign: "center",
  },
});