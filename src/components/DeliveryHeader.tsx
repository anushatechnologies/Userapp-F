import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLocation } from "../context/LocationContext";

const DeliveryHeader = () => {
  const navigation = useNavigation<any>();

  const { location } = useLocation();

  return (
    <LinearGradient
      colors={["#F8D66D", "#FFF"]}
      style={styles.container}
    >
      {/* TOP ROW */}
      <View style={styles.topRow}>
        <Text style={styles.brand}>
          AnushaBazaar
        </Text>

        <View style={styles.icons}>
          {/* WALLET */}
          <Pressable
            style={styles.wallet}
            onPress={() =>
              navigation.navigate("Wallet")
            }
          >
            <Text style={styles.walletText}>
              ₹0
            </Text>
          </Pressable>

          {/* PROFILE */}
          <Pressable
            onPress={() =>
              navigation.navigate("Profile")
            }
          >
            <Ionicons
              name="person-circle"
              size={38}
            />
          </Pressable>
        </View>
      </View>

      {/* DELIVERY TIME */}
      <View style={styles.deliveryRow}>
        <Text style={styles.time}>
          12 minutes
        </Text>

        <Text style={styles.distance}>
          1.1 km away
        </Text>
      </View>

      {/* LOCATION SELECT */}
      <Pressable
        style={styles.locationRow}
        onPress={() =>
          navigation.navigate("SelectLocation")
        }
      >
        <Ionicons
          name="location-outline"
          size={16}
        />

        <Text
          numberOfLines={1}
          style={styles.location}
        >
          {location?.address ||
            "Select delivery location"}
        </Text>

        <Ionicons
          name="chevron-down"
          size={16}
        />
      </Pressable>
    </LinearGradient>
  );
};

export default DeliveryHeader;

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brand: {
    fontSize: 22,
    fontWeight: "600",
  },

  icons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  wallet: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 10,
  },

  walletText: {
    fontWeight: "700",
  },

  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  time: {
    fontSize: 30,
    fontWeight: "700",
  },

  distance: {
    marginLeft: 10,
    backgroundColor: "#D6ECF2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 4,
  },

  location: {
    flex: 1,
    color: "#555",
  },
});