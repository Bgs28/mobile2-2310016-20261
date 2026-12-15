import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  deletePelanggan,
  getPelanggan,
  PelangganData,
} from "@/services/pelangganService";
import { getAuthSession } from "@/services/authService";

export default function PelangganListScreen() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [data, setData] = useState<PelangganData[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Ambil token dari storage
  useEffect(() => {
    (async () => {
      const t = await getAuthSession();
      if (!t) {
        Alert.alert("Sesi habis", "Silakan login ulang.");
        router.replace("/login");
        return;
      }
      setToken(t.token);
    })();
  }, [router]);

  // Muat data setiap token / search berubah
  const loadData = useCallback(async (t: string, keyword: string) => {
    try {
      setLoading(true);
      const list = await getPelanggan(t, keyword);
      setData(list);
    } catch (e: any) {
      Alert.alert("Gagal memuat", e.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadData(token, search);
  }, [token, search, loadData]);

  // Hapus dengan konfirmasi
  const handleDelete = (item: PelangganData) => {
    Alert.alert(
      "Hapus Pelanggan",
      `Yakin menghapus "${item.nama_pelanggan}"?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            if (!token) return;
            try {
              await deletePelanggan(token, item.id);
              loadData(token, search);
            } catch (e: any) {
              Alert.alert("Gagal menghapus", e.message);
            }
          },
        },
      ],
    );
  };

  if (loading && data.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Memuat data pelanggan...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Daftar Pelanggan</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => router.push("/pelanggan/form" as never)}
        >
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addButtonText}>Tambah</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={18} color="#9ca3af" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari nama / kode / telepon..."
          placeholderTextColor="#9ca3af"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        refreshing={loading}
        onRefresh={() => token && loadData(token, search)}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.emptyWrapper}>
            <Ionicons name="people-outline" size={48} color="#d1d5db" />
            <Text style={styles.empty}>Belum ada data pelanggan.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.nama_pelanggan.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.nama_pelanggan}</Text>
                <Text style={styles.cardSub}>{item.kode_pelanggan}</Text>
                {!!item.no_hp && (
                  <Text style={styles.cardInfo}>📞 {item.no_hp}</Text>
                )}
                {!!item.alamat && (
                  <Text style={styles.cardInfo} numberOfLines={1}>
                    📍 {item.alamat}
                  </Text>
                )}
              </View>
            </View>
            <View style={styles.actions}>
              <Pressable
                style={styles.actionBtn}
                onPress={() =>
                  router.push(`/pelanggan/form?id=${item.id}` as never)
                }
              >
                <Ionicons name="create-outline" size={20} color="#2563eb" />
              </Pressable>
              <Pressable
                style={styles.actionBtn}
                onPress={() => handleDelete(item)}
              >
                <Ionicons name="trash-outline" size={20} color="#dc2626" />
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f7fb", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 8, color: "#6b7280" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "700", color: "#1f2937" },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563eb",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  addButtonText: { color: "#fff", fontWeight: "600" },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    gap: 8,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardLeft: { flexDirection: "row", flex: 1, alignItems: "center", gap: 10 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#2563eb", fontWeight: "700", fontSize: 16 },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#111827" },
  cardSub: { fontSize: 12, color: "#6b7280", marginTop: 2 },
  cardInfo: { fontSize: 12, color: "#374151", marginTop: 2 },
  actions: { flexDirection: "row", gap: 8 },
  actionBtn: { padding: 6 },
  emptyWrapper: { alignItems: "center", marginTop: 60 },
  empty: { textAlign: "center", color: "#6b7280", marginTop: 8 },
});
