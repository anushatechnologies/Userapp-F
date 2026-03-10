import React, { useState, useEffect } from "react";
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
import firebase from "./config/firebase";

const OtpScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { login } = useAuth();

  const { verificationId, phone, name } = route.params || {};

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  // Resend OTP timer
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const verifyOtp = async () => {
    if (code.length !== 6) {
      Alert.alert("Invalid OTP", "Enter 6 digit OTP");
      return;
    }

    setLoading(true);

    try {
      const credential = firebase.auth.PhoneAuthProvider.credential(
        verificationId,
        code
      );
      await firebase.auth().signInWithCredential(credential);

      // Save user in context
      login({
        name: name || "Customer",
        phone: phone,
      });

      setLoading(false);

      // Reset navigation stack to MainTabs
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    } catch (error: any) {
      setLoading(false);
      console.log("OTP Verify Error:", error);
      Alert.alert(
        "Verification Failed",
        error?.message || "Invalid OTP. Please try again."
      );
    }
  };

  const resendOtp = () => {
    setCanResend(false);
    setResendTimer(30);
    Alert.alert("Resend OTP", "Go back and re-enter your number to resend OTP.");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          OTP sent to +91 {phone}
        </Text>
      </View>

      <View style={styles.otpContainer}>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          maxLength={6}
          value={code}
          onChangeText={setCode}
          placeholder="● ● ● ● ● ●"
          placeholderTextColor="#ccc"
          autoFocus
        />
      </View>

      <Pressable
        style={[styles.button, { opacity: code.length === 6 ? 1 : 0.6 }]}
        onPress={verifyOtp}
        disabled={code.length !== 6 || loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify & Login</Text>
        )}
      </Pressable>

      {/* Resend OTP */}
      <View style={styles.resendContainer}>
        {canResend ? (
          <Pressable onPress={resendOtp}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </Pressable>
        ) : (
          <Text style={styles.timerText}>
            Resend OTP in {resendTimer}s
          </Text>
        )}
      </View>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
  },
  otpContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#f2f2f2",
    padding: 18,
    borderRadius: 14,
    textAlign: "center",
    fontSize: 22,
    letterSpacing: 8,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  button: {
    backgroundColor: "#0A8754",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  resendContainer: {
    alignItems: "center",
    marginTop: 24,
  },
  resendText: {
    color: "#0A8754",
    fontWeight: "600",
    fontSize: 14,
  },
  timerText: {
    color: "#999",
    fontSize: 13,
  },
});