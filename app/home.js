import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { getMahasiswa } from "../firestoreService";

export default function HomeScreen() {
  const [mahasiswa, setMahasiswa] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getMahasiswa();
    setMahasiswa(data);
  };

  return (
    <ScrollView>
      <Text>Data Mahasiswa</Text>

      {mahasiswa.map(item => (
        <View key={item.id} style={{ marginBottom: 20 }}>
          <Text>Nama: {item.nama}</Text>
          <Text>NIM: {item.nim}</Text>
          <Text>Jurusan: {item.jurusan}</Text>
          <Text>Semester: {item.semester}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
