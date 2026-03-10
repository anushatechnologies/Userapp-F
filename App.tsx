import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootStack from "./src/navigation/RootStack";
import { LocationProvider } from "./src/context/LocationContext";
import { AuthProvider } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <LocationProvider>
          <NavigationContainer>
            <RootStack />
          </NavigationContainer>
        </LocationProvider>
      </CartProvider>
    </AuthProvider>
  );
}