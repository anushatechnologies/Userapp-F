import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabs from "./BottomTabs";

/* Core Screens */
import WalletScreen from "../screens/WalletScreen";
import SelectLocationScreen from "../screens/SelectLocationScreen";
import ProfileScreen from "../screens/ProfileScreen";

/* Auth */
import LoginScreen from "../screens/LoginScreen";
import OtpScreen from "../screens/OtpScreen";

/* Profile */
import OrdersScreen from "../screens/OrdersScreen";
import SavedAddressScreen from "../screens/SavedAddressScreen";
import WishlistScreen from "../screens/WishlistScreen";
import PaymentScreen from "../screens/PaymentScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import EditProfileScreen from "../screens/EditProfileScreen";

/* Product Flow */
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import CategoryProductsScreen from "../screens/CategoryProductsScreen";
import CartScreen from "../screens/CartScreen";

/* Info */
import PrivacyScreen from "../screens/PrivacyScreen";
import TermsScreen from "../screens/TermsScreen";
import GeneralInfoScreen from "../screens/GeneralInfoScreen";
import HelpScreen from "../screens/HelpScreen";

/* ================= TYPES ================= */

export type RootStackParamList = {
  MainTabs: undefined;

  /* Product Flow */
  ProductDetail: { product: any };
  Checkout: undefined;
  CategoryProducts: { category: string };
  Cart: undefined;

  /* Core */
  Wallet: undefined;
  SelectLocation: undefined;
  Profile: undefined;

  /* Auth */
  Login: undefined;
  Otp: {
    name: string;
    phone: string;
    verificationId: string;
  };

  /* Profile */
  Orders: undefined;
  SavedAddress: undefined;
  Wishlist: undefined;
  Payment: undefined;
  Notifications: undefined;
  EditProfile: undefined;

  /* Info */
  GeneralInfo: undefined;
  Privacy: undefined;
  Terms: undefined;
  Help: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/* ================= NAVIGATION ================= */

const RootStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      {/* MAIN APP */}
      <Stack.Screen name="MainTabs" component={BottomTabs} />

      {/* PRODUCT FLOW */}
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
      />

      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
      />

      <Stack.Screen
        name="CategoryProducts"
        component={CategoryProductsScreen}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
      />

      {/* CORE */}
      <Stack.Screen name="Wallet" component={WalletScreen} />

      <Stack.Screen
        name="SelectLocation"
        component={SelectLocationScreen}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />

      {/* AUTH */}
      <Stack.Screen name="Login" component={LoginScreen} />

      <Stack.Screen name="Otp" component={OtpScreen} />

      {/* PROFILE */}
      <Stack.Screen name="Orders" component={OrdersScreen} />

      <Stack.Screen
        name="SavedAddress"
        component={SavedAddressScreen}
      />

      <Stack.Screen
        name="Wishlist"
        component={WishlistScreen}
      />

      <Stack.Screen
        name="Payment"
        component={PaymentScreen}
      />

      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
      />

      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />

      {/* INFO */}
      <Stack.Screen
        name="GeneralInfo"
        component={GeneralInfoScreen}
      />

      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
      />

      <Stack.Screen
        name="Terms"
        component={TermsScreen}
      />

      <Stack.Screen
        name="Help"
        component={HelpScreen}
      />
    </Stack.Navigator>
  );
};

export default RootStack;