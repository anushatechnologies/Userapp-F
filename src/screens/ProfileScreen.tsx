import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootStack";
import { useAuth } from "../context/AuthContext";
import Constants from "expo-constants";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const ProfileScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.topSection}>
          <Text style={styles.headerTitle}>My Account</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            {user ? (
              <>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.phone}>{user.phone}</Text>
              </>
            ) : (
              <Pressable
                onPress={() => navigation.navigate("Login")}
              >
                <Text style={styles.loginText}>
                  Login / Sign Up →
                </Text>
              </Pressable>
            )}
          </View>

          {user && (
            <Pressable
              onPress={() => navigation.navigate("EditProfile")}
            >
              <Ionicons
                name="create-outline"
                size={20}
                color="#0A8754"
              />
            </Pressable>
          )}
        </View>

        {/* Account Options */}
        <View style={styles.card}>
          <MenuItem title="Orders" icon="receipt-outline" onPress={() => navigation.navigate("Orders")} />
          <MenuItem title="Saved Addresses" icon="location-outline" onPress={() => navigation.navigate("SavedAddress")} />
          <MenuItem title="Wishlist" icon="heart-outline" onPress={() => navigation.navigate("Wishlist")} />
          <MenuItem title="Payments" icon="card-outline" onPress={() => navigation.navigate("Payment")} />
          <MenuItem title="Notifications" icon="notifications-outline" onPress={() => navigation.navigate("Notifications")} />
          <MenuItem title="General Information" icon="information-circle-outline" onPress={() => navigation.navigate("GeneralInfo")} />
        </View>

        {/* Logout */}
        {user && (
          <Pressable
            style={styles.logoutBtn}
            onPress={() => setShowLogoutModal(true)}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        )}

        {/* App Version */}
        <View style={styles.versionBox}>
          <Text style={styles.versionLabel}>App Version</Text>
          <Text style={styles.versionValue}>
            {Constants.expoConfig?.version || "1.0.0"}
          </Text>
        </View>
      </ScrollView>

      {/* ===== Styled Logout Modal ===== */}
      {showLogoutModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalSubtitle}>
              Are you sure you want to logout?
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.confirmBtn}
                onPress={() => {
                  setShowLogoutModal(false);
                  logout();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: "MainTabs" }],
                  });
                }}
              >
                <Text style={styles.confirmText}>Logout</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

type MenuItemProps = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
};

const MenuItem = ({ title, icon, onPress }: MenuItemProps) => (
  <Pressable
    style={({ pressed }) => [
      styles.menuItem,
      pressed && { backgroundColor: "#f2f2f2" },
    ]}
    android_ripple={{ color: "#e0e0e0" }}
    onPress={onPress}
  >
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={22} color="#333" />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Ionicons name="chevron-forward-outline" size={18} color="#999" />
  </Pressable>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f7fb" },

  topSection: { padding: 20 },

  headerTitle: { fontSize: 22, fontWeight: "700" },

  profileCard: {
    marginHorizontal: 15,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 4,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#0A8754",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  avatarText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  name: { fontSize: 17, fontWeight: "600" },
  phone: { color: "#777", marginTop: 4 },

  loginText: { color: "#0A8754", fontWeight: "600" },

  card: {
    margin: 15,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 3,
  },

  menuItem: {
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  menuLeft: { flexDirection: "row", alignItems: "center" },

  menuText: { marginLeft: 15, fontSize: 15 },

  logoutBtn: {
    marginHorizontal: 15,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },

  logoutText: { color: "red", fontWeight: "600" },

  versionBox: { alignItems: "center", marginVertical: 25 },

  versionLabel: { color: "#888", fontSize: 12 },

  versionValue: { fontWeight: "600", marginTop: 3 },

  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  modalSubtitle: {
    color: "#666",
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  cancelBtn: { padding: 10, marginRight: 10 },

  confirmBtn: { padding: 10 },

  cancelText: { color: "#666" },

  confirmText: { color: "red", fontWeight: "600" },
});