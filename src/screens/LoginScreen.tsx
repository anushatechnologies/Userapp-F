import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import firebase from "./config/firebase";

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const isValidPhone = /^[6-9]\d{9}$/.test(phone);

  const sendOtp = async () => {
    if (!name.trim()) {
      Alert.alert("Name Required", "Please enter your full name");
      return;
    }

    if (!isValidPhone) {
      Alert.alert(
        "Invalid Number",
        "Enter valid 10-digit mobile number"
      );
      return;
    }

    setLoading(true);

    try {
      const phoneProvider = new firebase.auth.PhoneAuthProvider();
      const verificationId = await phoneProvider.verifyPhoneNumber(
        `+91${phone}`,
        recaptchaVerifier.current!
      );

      setLoading(false);

      navigation.navigate("Otp", {
        name: name.trim(),
        phone,
        verificationId,
      });
    } catch (error: any) {
      setLoading(false);
      console.log("OTP Error:", error);
      Alert.alert(
        "OTP Failed",
        error?.message || "Could not send OTP. Please try again."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Firebase reCAPTCHA (invisible) */}
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebase.app().options}
        attemptInvisibleVerification={true}
      />

      {/* Premium Gradient Header */}
      <LinearGradient
        colors={["#0A8754", "#046c43"]}
        style={styles.topSection}
      >
        <Text style={styles.welcome}>Welcome 👋</Text>
        <Text style={styles.subText}>
          Login to continue shopping
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            placeholder="Enter your name"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>
            <TextInput
              placeholder="Enter 10 digit number"
              style={[
                styles.phoneInput,
                phone.length > 0 && !isValidPhone
                  ? styles.invalidInput
                  : null,
              ]}
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          {!isValidPhone && phone.length === 10 && (
            <Text style={styles.errorText}>
              Enter valid Indian mobile number
            </Text>
          )}

          <Pressable
            style={[
              styles.button,
              { opacity: name && isValidPhone ? 1 : 0.6 },
            ]}
            onPress={sendOtp}
            disabled={!name || !isValidPhone || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                Send OTP
              </Text>
            )}
          </Pressable>

          <Text style={styles.termsText}>
            By continuing, you agree to our Terms &
            Privacy Policy.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f6f7fb",
  },

  topSection: {
    paddingTop: 90,
    paddingBottom: 50,
    paddingHorizontal: 20,
  },

  welcome: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },

  subText: {
    color: "#e0f5ec",
    marginTop: 6,
    fontSize: 14,
  },

  container: {
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 22,
    elevation: 6,
  },

  label: {
    fontSize: 13,
    color: "#555",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#f2f2f2",
    padding: 16,
    borderRadius: 14,
    marginBottom: 5,
  },

  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  countryCode: {
    backgroundColor: "#f2f2f2",
    padding: 16,
    borderRadius: 14,
    marginRight: 8,
  },

  countryCodeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },

  phoneInput: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 16,
    borderRadius: 14,
  },

  invalidInput: {
    borderWidth: 1,
    borderColor: "red",
  },

  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#0A8754",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 15,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  termsText: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
    marginTop: 15,
  },
});