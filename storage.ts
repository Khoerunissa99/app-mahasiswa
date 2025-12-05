import * as MMKVModule from "react-native-mmkv";


const MMKVConstructor: any =

  (MMKVModule as any).MMKV ||

  (MMKVModule as any).default;


let storage: any;

if (MMKVConstructor) {

  storage = new MMKVConstructor();
  console.log("[storage] MMKV berhasil diinisialisasi.");
} else {

  console.warn(
    "[storage] MMKV constructor tidak ditemukan. Menggunakan fallback in-memory storage."
  );
  const map = new Map<string, string>();
  storage = {
    set: (key: string, value: string) => map.set(key, value),
    getString: (key: string) => map.get(key) ?? null,
    delete: (key: string) => map.delete(key),
  };
}

/**
 * Instansi storage yang digunakan (MMKV atau fallback).
 */
export { storage };

/**
 * Menyimpan data pengguna ke storage.
 * @param user Objek pengguna (tipe apa pun)
 */
export const saveUser = (user: any) => {
  try {
    storage.set("user", JSON.stringify(user));
  } catch (error) {
    console.error("[storage] Gagal menyimpan user:", error);
  }
};

/**
 * Mengambil data pengguna dari storage.
 * @returns Objek pengguna jika ada, atau null.
 */
export const getUser = (): any | null => {
  try {
    const json = storage.getString("user");
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error("[storage] Gagal mengambil atau parsing user:", error);
    return null;
  }
};

/**
 * Menghapus data pengguna dari storage.
 */
export const clearUser = () => {
  try {
    storage.delete("user");
  } catch (error) {
    console.error("[storage] Gagal menghapus user:", error);
  }
};