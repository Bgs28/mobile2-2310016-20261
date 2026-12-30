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
import { getAuthSession } from "@/services/authService";
import { Ionicons } from "@expo/vector-icons";
import {
  createSupplier,
  getSupplier,
  updateSupplier,
} from "@/services/supplierService";

export default function SupplierFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!id;

  const [token, setToken] = useState<string | null>(null);
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [namaKontak, setNamaKontak] = useState("");
  const [hp, sethp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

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
          const list = await getSupplier(t.token);
          const item = list.find((p) => String(p.id) === String(id));
          if (item) {
            setKode(item.kode_supplier);
            setNama(item.nama_supplier);
            setNamaKontak(item.nama_kontak);
            sethp(item.no_hp ?? "");
            setAlamat(item.alamat ?? "");
            setEmail(item.email ?? "");
          } else {
            Alert.alert("Data tidak ditemukan", "Supplier tidak ada.");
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
      Alert.alert("Validasi", "Kode dan Nama supplier wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        kode_supplier: kode.trim(),
        nama_supplier: nama.trim(),
        nama_kontak: namaKontak.trim(),
        no_hp: hp.trim() || undefined,
        alamat: alamat.trim() || undefined,
        email: email.trim() || undefined,
      };

      if (isEdit && id) {
        await updateSupplier(token, Number(id), payload);
        Alert.alert("Sukses", "Data supplier berhasil diperbarui.");
      } else {
        await createSupplier(token, payload);
        Alert.alert("Sukses", "Supplier baru berhasil disimpan.");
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
        <ActivityIndicator size="large" color="#059669" />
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
          Kode Supplier <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={kode}
          onChangeText={setKode}
          placeholder="Mis. SUP006"
          placeholderTextColor="#9ca3af"
          autoCapitalize="characters"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>
          Nama Supplier <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={nama}
          onChangeText={setNama}
          placeholder="Nama perusahaan / toko"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Nama Kontak</Text>
        <TextInput
          style={styles.input}
          value={namaKontak}
          onChangeText={setNamaKontak}
          placeholder="Nama kontak supplier"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>No. hp</Text>
        <TextInput
          style={styles.input}
          value={hp}
          onChangeText={sethp}
          placeholder="021xxxxxxx"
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
          placeholder="email@perusahaan.com"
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
        style={[
          styles.button,
          { backgroundColor: "#059669" },
          saving && { opacity: 0.6 },
        ]}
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
              {isEdit ? "Simpan Perubahan" : "Simpan Supplier"}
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
