import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

const OtpScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { login } = useAuth(); // ✅ IMPORTANT

  const { verificationId, phone, name } = route.params || {};

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOtp = () => {
    if (code.length !== 6) {
      Alert.alert("Invalid OTP", "Enter 6 digit OTP");
      return;
    }

    setLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      if (code === verificationId) {
        // ✅ SAVE USER IN CONTEXT
        login({
          name: name || "Customer",
          phone: phone,
        });

        setLoading(false);

        // ✅ Reset navigation stack
        navigation.reset({
          index: 0,
          routes: [{ name: "MainTabs" }],
        });
      } else {
        setLoading(false);
        Alert.alert("Invalid OTP", "Please enter correct OTP");
      }
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Enter OTP sent to {phone}
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        maxLength={6}
        value={code}
        onChangeText={setCode}
      />

      <Pressable style={styles.button} onPress={verifyOtp}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify OTP</Text>
        )}
      </Pressable>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#f2f2f2",
    padding: 16,
    borderRadius: 12,
    textAlign: "center",
    fontSize: 18,
    letterSpacing: 5,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#0A8754",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});