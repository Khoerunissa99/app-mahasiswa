import React from "react";
import { StyleSheet, Image } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";
import ParallaxScrollView from "@/components/parallax-scroll-view";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#F3E5F5", dark: "#1A1A2E" }}
      headerImage={
        <Image
          source={require("@/assets/images/logo.jpeg")}
          style={styles.logo}
        />
      }
    >
      {/* Header Dashboard Admin*/}
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title" style={styles.title}>
          Dashboard Admin Akademik
        </ThemedText>
        <ThemedText style={styles.subText}>
          Selamat datang, Admin. Kelola data akademik dengan mudah.
        </ThemedText>
      </ThemedView>

      {/* Data Mahasiswa */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Data Mahasiswa
        </ThemedText>
        <ThemedText style={styles.cardText}>
          Lihat dan kelola data mahasiswa yang tersimpan pada Firebase Firestore.
        </ThemedText>

        <Link href="/mahasiswa" asChild>
          <ThemedText type="link" style={styles.linkButton}>
            ➜ Buka Data Mahasiswa
          </ThemedText>
        </Link>
      </ThemedView>

      {/* Opsional Tambahan */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Kelola Admin
        </ThemedText>
        <ThemedText style={styles.cardText}>
          Tambah atau ubah data profil admin akademik. (opsional)
        </ThemedText>

        <ThemedText type="link" style={[styles.linkButton, { opacity: 0.4 }]}>
          ➜ Fitur ini belum tersedia
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  logo: {
    height: 150,
    width: 150,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: 40,
  },

  headerContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
  },
  subText: {
    fontSize: 15,
    opacity: 0.7,
    marginTop: 4,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: "700",
  },
  cardText: {
    marginTop: 6,
    marginBottom: 12,
  },
  linkButton: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#6A1B9A",
  },
});
