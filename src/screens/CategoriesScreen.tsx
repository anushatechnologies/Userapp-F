import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import DeliveryHeader from "../components/DeliveryHeader";
import SearchBar from "../components/SearchBar";

const categories = [
  {
    title: "Grocery & Kitchen",
    items: [
      {
        name: "Vegetables & Fruits",
        image: require("../../assets/images/categories/vegetables.png"),
        key: "vegetables",
      },
      {
        name: "Atta, Rice & Dal",
        image: require("../../assets/images/products/rice.png"),
        key: "rice",
      },
      {
        name: "Oil, Ghee & Masala",
        image: require("../../assets/images/products/oil.png"),
        key: "oil",
      },
      {
        name: "Dairy, Bread & Eggs",
        image: require("../../assets/images/products/milk.png"),
        key: "dairy",
      },
      {
        name: "Bakery & Biscuits",
        image: require("../../assets/images/products/bread.png"),
        key: "bakery",
      },
      {
        name: "Dry Fruits & Cereals",
        image: require("../../assets/images/products/nuts.png"),
        key: "dryfruits",
      },
      {
        name: "Chicken, Meat & Fish",
        image: require("../../assets/images/products/chicken.png"),
        key: "meat",
      },
      {
        name: "Kitchenware & Appliances",
        image: require("../../assets/images/products/blender.png"),
        key: "kitchenware",
      },
    ],
  },

  {
    title: "Snacks & Drinks",
    items: [
      {
        name: "Chips & Namkeen",
        image: require("../../assets/images/products/chips.png"),
        key: "chips",
      },
      {
        name: "Sweets & Chocolates",
        image: require("../../assets/images/products/chocolate.png"),
        key: "chocolate",
      },
      {
        name: "Drinks & Juices",
        image: require("../../assets/images/products/juice.png"),
        key: "drinks",
      },
      {
        name: "Tea, Coffee & Milk Drinks",
        image: require("../../assets/images/products/coffee.png"),
        key: "coffee",
      },
    ],
  },
];

const CategoriesScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>

      {/* SAME HEADER AS HOME */}
      <DeliveryHeader />

      {/* SEARCH BAR */}
      <SearchBar />

      {/* CATEGORY GRID */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories.map((section) => (
          <View key={section.title}>
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <View style={styles.grid}>
              {section.items.map((item) => (
                <Pressable
                  key={item.name}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate("CategoryProducts", {
                      category: item.key,
                    })
                  }
                >
                  <Image
                    source={item.image}
                    style={styles.image}
                  />

                  <Text style={styles.cardText}>
                    {item.name}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

    </View>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 15,
    marginTop: 15,
    marginBottom: 10,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  card: {
    width: "23%",
    backgroundColor: "#e8f1f2",
    padding: 10,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 15,
  },

  image: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },

  cardText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
});