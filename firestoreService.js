import { db } from "./firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export const getMahasiswa = async () => {
  const snapshot = await getDocs(collection(db, "mahasiswa"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
