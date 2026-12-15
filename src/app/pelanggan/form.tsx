import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  createPelanggan,
  getPelanggan,
  updatePelanggan,
} from "@/services/pelangganService";
import { getAuthSession } from "@/services/authService";

export default function PelangganFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!id;

  const [token, setToken] = useState<string | null>(null);
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  // Ambil token + data lama jika mode edit
  useEffect(() => {
    (async () => {
      const t = await getAuthSession();
      if (!t) {
        router.replace("/login");
        return;
      }
      setToken(t.token);

      if (isEdit && id) {
        try {
          const list = await getPelanggan(t.token);
          const item = list.find((p) => String(p.id) === String(id));
          if (item) {
            setKode(item.kode_pelanggan);
            setNama(item.nama_pelanggan);
            setTelepon(item.no_hp ?? "");
            setAlamat(item.alamat ?? "");
            setEmail(item.email ?? "");
          } else {
            Alert.alert("Data tidak ditemukan", "Pelanggan tidak ada.");
            router.back();
          }
        } catch (e: any) {
          Alert.alert("Gagal memuat", e.message);
        } finally {
          setLoading(false);
        }
      }
    })();
  }, [id, isEdit, router]);

  const handleSubmit = async () => {
    if (!token) return;
    if (!kode.trim() || !nama.trim()) {
      Alert.alert("Validasi", "Kode dan Nama pelanggan wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        kode_pelanggan: kode.trim(),
        nama_pelanggan: nama.trim(),
        no_hp: telepon.trim() || undefined,
        alamat: alamat.trim() || undefined,
        email: email.trim() || undefined,
      };

      if (isEdit && id) {
        await updatePelanggan(token, Number(id), payload);
        Alert.alert("Sukses", "Data pelanggan berhasil diperbarui.");
      } else {
        await createPelanggan(token, payload);
        Alert.alert("Sukses", "Pelanggan baru berhasil disimpan.");
      }
      router.back();
    } catch (e: any) {
      Alert.alert("Gagal menyimpan", e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.field}>
        <Text style={styles.label}>
          Kode Pelanggan <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={kode}
          onChangeText={setKode}
          placeholder="Mis. PLG007"
          placeholderTextColor="#9ca3af"
          autoCapitalize="characters"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>
          Nama Pelanggan <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={nama}
          onChangeText={setNama}
          placeholder="Nama lengkap / nama toko"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>No. Telepon</Text>
        <TextInput
          style={styles.input}
          value={telepon}
          onChangeText={setTelepon}
          placeholder="08xxxxxxxxxx"
          placeholderTextColor="#9ca3af"
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="email@contoh.com"
          placeholderTextColor="#9ca3af"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Alamat</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={alamat}
          onChangeText={setAlamat}
          placeholder="Alamat lengkap"
          placeholderTextColor="#9ca3af"
          multiline
        />
      </View>

      <Pressable
        style={[styles.button, saving && { opacity: 0.6 }]}
        onPress={handleSubmit}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <Ionicons
              name="save-outline"
              size={18}
              color="#fff"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.buttonText}>
              {isEdit ? "Simpan Perubahan" : "Simpan Pelanggan"}
            </Text>
          </>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f6f7fb", paddingBottom: 40 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  field: { marginBottom: 4 },
  label: {
    fontSize: 13,
    color: "#374151",
    marginBottom: 6,
    marginTop: 12,
    fontWeight: "600",
  },
  required: { color: "#dc2626" },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  multiline: { minHeight: 80, textAlignVertical: "top" },
  button: {
    flexDirection: "row",
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
