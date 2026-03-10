import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
  RefreshControl,
  FlatList,
} from "react-native";

import DeliveryHeader from "../components/DeliveryHeader";
import SearchBar from "../components/SearchBar";
import CategoryTabs from "../components/CategoryTabs";
import CategoryGrid from "../components/CategoryGrid";
import TopPicksList from "../components/TopPicksList";
import BannerCarousel from "../components/BannerCarousel";
import BestSellerSection from "../components/BestSellerSection";
import RiceSection from "../components/RiceSection";

import FloatingCart from "../components/FloatingCart";

const HomeScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState("All");

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const sections = [
    { key: "banner" },
    { key: "categories" },
    { key: "topPicks" },
    { key: "bestSeller" },
    { key: "rice" },
  ];

  const renderSection = ({ item }: any) => {
    switch (item.key) {
      case "banner":
        return <BannerCarousel />;

      case "categories":
        return (
          <>
            <SectionTitle title="Shop by Category" />
            <CategoryGrid />
          </>
        );

      case "topPicks":
        return (
          <>
            <SectionTitle title="Top Picks For You" />
            <TopPicksList filter={filter} />
          </>
        );

      case "bestSeller":
        return (
          <>
            <SectionTitle title="Best Sellers" />
            <BestSellerSection />
          </>
        );

      case "rice":
        return (
          <>
            <SectionTitle title="Rice & Grocery Deals" />
            <RiceSection />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <FlatList
        data={sections}
        keyExtractor={(item) => item.key}
        renderItem={renderSection}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            <DeliveryHeader />
            <SearchBar />
            <CategoryTabs onChange={setFilter} />
          </View>
        }
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* BLINKIT STYLE CART POPUP */}
      <FloatingCart />

    </View>
  );
};

const SectionTitle = ({ title }: any) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.viewAll}>View All</Text>
  </View>
);

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fdfb",
  },

  headerWrapper: {
    backgroundColor: "#f9fdfb",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 18,
    marginTop: 25,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },

  viewAll: {
    color: "#0A8754",
    fontWeight: "600",
  },
});