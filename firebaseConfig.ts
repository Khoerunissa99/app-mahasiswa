import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqJqb5jFt2AkI55P1L-q_gCZN_xarbKss",
  authDomain: "mahasiswa-86940.firebaseapp.com",
  projectId: "mahasiswa-86940",
  storageBucket: "mahasiswa-86940.firebasestorage.app",
  messagingSenderId: "240327355398",
  appId: "1:240327355398:web:b62617f356b60467aea787",
  measurementId: "G-ZX9CPVHMPN"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
