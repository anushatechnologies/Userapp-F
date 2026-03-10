import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Alert,
  Animated,
  TouchableOpacity,
  Image,
} from "react-native";

import MapView, { Region } from "react-native-maps";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { useLocation } from "../context/LocationContext";

const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1d2c4d" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#304a7d" }] },
];

const STORE_LOCATION = {
  latitude: 17.385044,
  longitude: 78.486671,
};

const SelectLocationScreen = () => {
  const navigation = useNavigation<any>();
  const { setLocation } = useLocation();

  const mapRef = useRef<MapView>(null);
  const pinAnim = useRef(new Animated.Value(0)).current;
  const debounceRef = useRef<any>(null);

  const [region, setRegion] = useState<Region | null>(null);
  const [address, setAddress] = useState("");
  const [eta, setEta] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission denied");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const newRegion: Region = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      mapRef.current?.animateToRegion(newRegion, 600);

      setRegion(newRegion);
      updateAddressAndETA(newRegion);
    } catch {
      Alert.alert("Unable to fetch location");
    }
  };

  const updateAddressAndETA = async (coords: Region) => {
    try {
      const result = await Location.reverseGeocodeAsync(coords);

      if (result.length > 0) {
        const d = result[0];
        const fullAddress = [
          d.name,
          d.street,
          d.city,
          d.region,
        ]
          .filter(Boolean)
          .join(", ");

        setAddress(fullAddress);
      }

      calculateETA(coords);
    } catch {
      setAddress("Address not found");
    }

    setLoading(false);
  };

  const calculateETA = (coords: Region) => {
    const distance =
      Math.sqrt(
        Math.pow(coords.latitude - STORE_LOCATION.latitude, 2) +
          Math.pow(coords.longitude - STORE_LOCATION.longitude, 2)
      ) * 111;

    const estimatedTime = Math.max(10, Math.round(distance * 5));

    setEta(estimatedTime);
  };

  const onRegionChangeComplete = (newRegion: Region) => {
    setRegion(newRegion);

    Animated.sequence([
      Animated.timing(pinAnim, {
        toValue: -12,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(pinAnim, {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      updateAddressAndETA(newRegion);
    }, 500);
  };

  const handleConfirm = () => {
    if (!region) return;

    setLocation({
      latitude: region.latitude,
      longitude: region.longitude,
      address,
    });

    navigation.goBack();
  };

  if (loading || !region) {
    return (
      <View style={styles.loader}>
        <Image
          source={require("../../assets/company-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        customMapStyle={DARK_MAP_STYLE}
        onRegionChangeComplete={onRegionChangeComplete}
      />

      {/* CENTER PIN */}
      <Animated.View
        style={[
          styles.pinContainer,
          { transform: [{ translateY: pinAnim }] },
        ]}
      >
        <Ionicons name="location" size={42} color="#FF3B30" />
      </Animated.View>

      {/* GPS BUTTON */}
      <TouchableOpacity
        style={styles.gpsButton}
        onPress={getCurrentLocation}
      >
        <Ionicons name="locate" size={22} color="#fff" />
      </TouchableOpacity>

      {/* BOTTOM CARD */}
      <View style={styles.bottomCard}>
        <Text style={styles.addressText}>{address}</Text>

        {eta && (
          <Text style={styles.etaText}>
            ⚡ Delivery in {eta} mins
          </Text>
        )}

        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmText}>
            Confirm Location
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectLocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  pinContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -21,
    marginTop: -42,
  },

  gpsButton: {
    position: "absolute",
    bottom: 150,
    right: 20,
    backgroundColor: "#0A8754",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  bottomCard: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#121212",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  addressText: {
    color: "#fff",
    marginBottom: 10,
  },

  etaText: {
    color: "#0A8754",
    marginBottom: 15,
  },

  confirmBtn: {
    backgroundColor: "#0A8754",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  confirmText: {
    color: "#fff",
    fontWeight: "bold",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  logo: {
    width: 180,
    height: 180,
  },
});