import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { saveUser } from "../storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";


export default function LoginAdminScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      Alert.alert("Error", "Email dan password wajib diisi");
      return;
    }

    try {
      setLoading(true);
      const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password);
      const user = cred.user;

      saveUser({ uid: user.uid, email: user.email, role: "admin" });
      router.replace("/mahasiswa");
    } catch (err: any) {
      let message = "Terjadi kesalahan. Coba lagi nanti.";

      if (err.code === "auth/invalid-credential") message = "Email atau password salah.";
      if (err.code === "auth/user-not-found") message = "Akun tidak ditemukan.";
      if (err.code === "auth/too-many-requests") message = "Terlalu banyak percobaan login.";

      Alert.alert("Login gagal", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.headerBox}>
          <Image
            source={require("../assets/images/logo.jpeg")}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.appTitle}>Sistem Akademik</Text>
          <Text style={styles.univName}>Universitas Diponegoro</Text>
        </View>

        {/* FORM LOGIN */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Masuk ke Panel Admin</Text>
          <Text style={styles.cardSubtitle}>
            Gunakan akun admin yang terdaftar di sistem.
          </Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="admin@undip.ac.id"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            keyboardType="email-address"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />
          {/* PASSWORD */}
  <Text style={styles.label}>Password</Text>

  <View style={styles.passwordWrapper}>
    <TextInput
      style={styles.passwordInput}
      placeholder="••••••••"
      placeholderTextColor="#9CA3AF"
      secureTextEntry={!showPassword}
      value={password}
      onChangeText={setPassword}
    />

    <TouchableOpacity
      onPress={() => setShowPassword(!showPassword)}
      style={styles.eyeButton}
    >
      <MaterialCommunityIcons
        name={showPassword ? "eye-off" : "eye"}
        size={24}
        color="#6B7280"
      />
    </TouchableOpacity>
  </View>
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Masuk</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.helperText}>
              Akses hanya untuk petugas akademik universitas.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    );
  }

  const PRIMARY = "#4F6EF7";

  const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: "#F6F7F9",
    justifyContent: "center",
  },

  /* HEADER */
  headerBox: {
    alignItems: "center",
    marginBottom: 18,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 10,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: PRIMARY,
  },
  univName: {
    fontSize: 15,
    color: "#4B5563",
    marginBottom: 10,
  },

  /* CARD */
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    color: "#4B5563",
    marginBottom: 4,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 14,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },

  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    paddingRight: 10,
    marginBottom: 14,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  eyeButton: {
    padding: 6,
  },
  eyeIcon: {
    fontSize: 20,
  },

  button: {
    backgroundColor: PRIMARY,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 6,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },

  helperText: {
    marginTop: 12,
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },
});