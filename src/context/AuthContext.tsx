import React, { createContext, useContext, useState, useEffect } from "react";
import firebase from "../screens/config/firebase";

type UserType = {
  name: string;
  phone: string;
};

type AuthContextType = {
  user: UserType | null;
  loading: boolean;
  login: (user: UserType) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        // User is signed in — use phone number from Firebase
        setUser((prev) => ({
          name: prev?.name || firebaseUser.displayName || "Customer",
          phone: firebaseUser.phoneNumber?.replace("+91", "") || "",
        }));
      } else {
        // User is signed out
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = (userData: UserType) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await firebase.auth().signOut();
    } catch (error) {
      console.log("Logout error:", error);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};