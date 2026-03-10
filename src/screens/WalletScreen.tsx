import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const WalletScreen = () => {
  const navigation = useNavigation<any>();
  const [balance, setBalance] = useState(2450);
  const [amount, setAmount] = useState("");

  const quickAmounts = [100, 200, 500, 1000, 5000];

  const handleAdd = () => {
    const num = Number(amount);
    if (num >= 100 && num <= 5000) {
      setBalance(balance + num);
      setAmount("");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>My Wallet</Text>
      </View>

      <Text style={styles.balance}>Balance: ₹{balance}</Text>

      <View style={styles.quickRow}>
        {quickAmounts.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.quickBtn}
            onPress={() => setAmount(String(item))}
          >
            <Text>+₹{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Add Money</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F5E6C5" },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "bold", marginLeft: 10 },
  balance: { fontSize: 18, marginBottom: 20 },
  quickRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickBtn: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    margin: 5,
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginVertical: 15,
  },
  button: {
    backgroundColor: "#0A8754",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});