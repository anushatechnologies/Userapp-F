import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootStack";
import { useLocationContext } from "../context/LocationContext";
import { SafeAreaView } from "react-native-safe-area-context";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Header = () => {
  const navigation = useNavigation<NavigationProp>();
  const { location } = useLocationContext();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Left Section */}
        <View style={{ flex: 1 }}>
          <Text style={styles.eta}>⚡ 11 mins</Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("SelectLocation")
            }
            activeOpacity={0.7}
          >
            <Text
              style={styles.location}
              numberOfLines={1}
            >
              {location?.address || "Select Location ▼"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Right Section */}
        <View style={styles.right}>
          {/* Wallet */}
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() =>
              navigation.navigate("Wallet")
            }
            activeOpacity={0.7}
          >
            <Ionicons
              name="wallet-outline"
              size={24}
              color="#000"
            />
          </TouchableOpacity>

          {/* Profile */}
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() =>
              navigation.getParent()?.navigate("Profile")
            }
            activeOpacity={0.7}
          >
            <Ionicons
              name="person-circle-outline"
              size={28}
              color="#000"
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Header;

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "#F5E6C5",
  },

  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#F5E6C5",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  eta: {
    fontSize: 16,
    fontWeight: "bold",
  },

  location: {
    fontSize: 14,
    color: "#0A8754",
    marginTop: 4,
    fontWeight: "600",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBtn: {
    marginLeft: 15,
  },
});