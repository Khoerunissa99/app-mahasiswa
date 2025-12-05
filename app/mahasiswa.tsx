import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  SafeAreaView,
  Modal,
  ToastAndroid,
  Alert,
  ScrollView,
} from "react-native";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

type TMhs = { id: string; nama: string; nim: string; prodi: string };

const PRODI_OPTIONS = [
  "Teknik Informatika",
  "Sistem Informasi",
  "Teknik Elektro",
  "Teknik Sipil",
  "Manajemen",
  "Akuntansi",
];

export default function MahasiswaScreen() {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");

  const [data, setData] = useState<TMhs[]>([]);
  
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState<TMhs[]>([]);
  const [totalProdi, setTotalProdi] = useState(0);
  const [mahasiswaAktif, setMahasiswaAktif] = useState(0);
  const [confirmVisible, setConfirmVisible] = useState(false);

  
  const [prodiOpen, setProdiOpen] = useState(false);

  const showToast = (message: string) => {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert("Info", message);
    }
  };

  const fetchMahasiswa = async () => {
    const snap = await getDocs(collection(db, "mahasiswa"));
    const result: TMhs[] = [];
    const prodiSet = new Set<string>();
    snap.forEach((doc) => {
      const d = doc.data() as Omit<TMhs, "id">;
      result.push({ id: doc.id, ...d });
      if (d.prodi) prodiSet.add(d.prodi);
    });
    setData(result);
    setFilteredData(result);
    setTotalProdi(prodiSet.size);
    setMahasiswaAktif(result.length);
  };

  const handleTambah = async () => {
    try {
      if (!nama || !nim || !prodi) {
        showToast("Lengkapi semua field terlebih dahulu");
        return;
      }
      await addDoc(collection(db, "mahasiswa"), { nama, nim, prodi });
      setNama("");
      setNim("");
      setProdi("");
      setConfirmVisible(false);
      showToast("Mahasiswa berhasil ditambahkan");
      fetchMahasiswa();
    } catch (e) {
      console.log(e);
      showToast("Gagal menambahkan data");
    }
  };

  const handleOpenConfirm = () => {
    if (!nama || !nim || !prodi) {
      showToast("Lengkapi semua field terlebih dahulu");
      return;
    }
    setConfirmVisible(true);
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text === "") {
      setFilteredData(data);
    } else {
      const filtered = data.filter(
        (mhs) =>
          mhs.nama.toLowerCase().includes(text.toLowerCase()) ||
          mhs.nim.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredData(filtered);
    }
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* ===== HEADER ===== */}
        <View style={styles.headerBox}>
          <View style={styles.headerTopRow}>
            <View style={styles.adminIcon}>
              <Text style={styles.adminIconText}>A</Text>
            </View>
            <View>
              <Text style={styles.headerTitle}>Dashboard Mahasiswa</Text>
              <Text style={styles.headerSub}>Admin Akademik Universitas Diponegoro</Text>
            </View>
          </View>
          <View style={styles.headerStats}>
            <Text style={styles.headerStatsTitle}>Panel Kontrol</Text>
            <Text style={styles.headerStatsSub}>
              Kelola data mahasiswa dengan mudah
            </Text>
          </View>

          <View style={styles.statCardRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Mahasiswa</Text>
              <Text style={styles.statNumber}>{data.length}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Jumlah Program Studi</Text>
              <Text style={styles.statNumber}>{totalProdi}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Mahasiswa Aktif</Text>
              <Text style={styles.statNumber}>{mahasiswaAktif}</Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/*FORM INPUT*/}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Tambah Mahasiswa</Text>

            <TextInput
              style={styles.input}
              placeholder="Nama Mahasiswa"
              value={nama}
              onChangeText={setNama}
            />
            <TextInput
              style={styles.input}
              placeholder="NIM"
              value={nim}
              onChangeText={setNim}
            />
            <View style={styles.dropdownWrapper}>
              <Text style={styles.dropdownLabel}>Program Studi</Text>
              <TouchableOpacity
                style={styles.dropdownSelected}
                onPress={() => setProdiOpen((prev) => !prev)}
              >
                <Text
                  style={
                    prodi ? styles.dropdownSelectedText : styles.dropdownPlaceholder
                  }
                >
                  {prodi || "Pilih Program Studi"}
                </Text>
                <Text
                  style={[
                    styles.dropdownArrow,
                    prodiOpen && styles.dropdownArrowOpen,
                  ]}
                >
                  ▼
                </Text>
              </TouchableOpacity>

              {prodiOpen && (
                <View style={styles.dropdownList}>
                  {PRODI_OPTIONS.map((p) => (
                    <TouchableOpacity
                      key={p}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setProdi(p);
                        setProdiOpen(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{p}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={handleOpenConfirm}
            >
              <Text style={styles.addButtonText}>+ Tambah Mahasiswa</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.searchWrapper}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Cari mahasiswa berdasarkan nama atau NIM..."
              value={search}
              onChangeText={handleSearch}
            />
          </View>

          {/*LIST MAHASISWA*/}
          <Text style={styles.listTitle}>Daftar Mahasiswa</Text>

          {filteredData.length === 0 ? (
            <Text style={styles.noDataText}>Mahasiswa tidak ditemukan</Text>
          ) : (
            filteredData.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>
                    {(item.nama?.charAt(0) || "M").toUpperCase()}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.nama}>{item.nama}</Text>
                  <Text style={styles.info}>NIM • {item.nim}</Text>
                  <Text style={styles.info}>Prodi • {item.prodi}</Text>
                </View>
              </View>
            ))
          )}
        </ScrollView>

        <Modal
          visible={confirmVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setConfirmVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Konfirmasi</Text>
              <Text style={styles.modalText}>
                Tambah data mahasiswa berikut?
              </Text>
              <Text style={styles.modalItem}>Nama: {nama}</Text>
              <Text style={styles.modalItem}>NIM: {nim}</Text>
              <Text style={styles.modalItem}>Prodi: {prodi}</Text>

              <View style={styles.modalButtonRow}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalCancel]}
                  onPress={() => setConfirmVisible(false)}
                >
                  <Text style={styles.modalCancelText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalConfirm]}
                  onPress={handleTambah}
                >
                  <Text style={styles.modalConfirmText}>Ya, Tambah</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#4F6EF7",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 16,
    backgroundColor: "#F6F7F9",
  },

  /* HEADER*/
  headerBox: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
    backgroundColor: "#4F6EF7",
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  adminIcon: {
    width: 52,
    height: 52,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  adminIconText: {
    fontSize: 23,
    fontWeight: "800",
    color: "#FFF",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFF",
  },
  headerSub: {
    fontSize: 13,
    color: "#E9EDFF",
    marginTop: 2,
  },
  headerStats: {
    marginTop: 10,
  },
  headerStatsTitle: {
    fontSize: 16,
    color: "#FFF",
    fontWeight: "700",
    marginBottom: 2,
  },
  headerStatsSub: {
    fontSize: 13,
    color: "#E9EDFF",
  },
  statCardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 4,
    alignItems: "center",
    elevation: 2,
  },
  statLabel: {
    fontSize: 13,
    color: "#6C7584",
    marginBottom: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4F6EF7",
  },

  /*FORM INPUT */
  formCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 18,
    elevation: 2,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#2F3B56",
  },
  input: {
    backgroundColor: "#F1F4FA",
    borderRadius: 12,
    padding: 13,
    borderWidth: 1,
    borderColor: "#D7DEEA",
    marginBottom: 12,
  },

  addButton: {
    backgroundColor: "#4F6EF7",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 6,
  },
  addButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "700",
  },

  dropdownWrapper: {
    marginBottom: 12,
  },
  dropdownLabel: {
    fontSize: 13,
    color: "#6C7584",
    marginBottom: 4,
  },
  dropdownSelected: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D7DEEA",
    backgroundColor: "#F1F4FA",
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownSelectedText: {
    fontSize: 14,
    color: "#111827",
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  dropdownArrow: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 8,
  },
  dropdownArrowOpen: {
    transform: [{ rotate: "180deg" }],
  },
  dropdownList: {
    marginTop: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D7DEEA",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    elevation: 3,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#111827",
  },

  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D7DEEA",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 16,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
    color: "#9CA3AF",
  },
  searchInput: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 14,
  },

  listTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2F3B56",
    marginBottom: 12,
  },
  noDataText: {
    fontSize: 15,
    color: "#8A94A6",
    textAlign: "center",
    marginTop: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EEF0F4",
    elevation: 2,
    marginBottom: 12,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: "#4F6EF7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFF",
  },
  nama: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2F3B56",
  },
  info: {
    fontSize: 14,
    color: "#6E7A8C",
    marginTop: 2,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    width: "100%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    color: "#2F3B56",
  },
  modalText: {
    fontSize: 14,
    color: "#6E7A8C",
    marginBottom: 12,
  },
  modalItem: {
    fontSize: 14,
    color: "#2F3B56",
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 18,
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginLeft: 8,
  },
  modalCancel: {
    backgroundColor: "#EEF1F7",
  },
  modalConfirm: {
    backgroundColor: "#4F6EF7",
  },
  modalCancelText: {
    color: "#4B5563",
    fontWeight: "600",
  },
  modalConfirmText: {
    color: "#FFF",
    fontWeight: "700",
  },
});
