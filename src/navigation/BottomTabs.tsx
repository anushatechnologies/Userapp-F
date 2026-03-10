import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import TopPicksScreen from "../screens/TopPicksScreen";
import OrderAgainScreen from "../screens/OrderAgainScreen";



export type RootTabParamList = {
  Home: undefined;
  Categories: undefined;
  "Top Picks": undefined;
  "Order Again": undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#0A8754",
        tabBarStyle: {
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Categories") iconName = "grid";
          else if (route.name === "Top Picks") iconName = "star";
          else iconName = "repeat";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Top Picks" component={TopPicksScreen} />
      <Tab.Screen name="Order Again" component={OrderAgainScreen} />
      
    </Tab.Navigator>
  );
};

export default BottomTabs;