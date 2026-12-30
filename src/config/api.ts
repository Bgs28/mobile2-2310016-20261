// Ganti alamat IP dengan IPv4 laptop
// export const API_BASE_URL = "http://localhost:8000/api/";
export const API_BASE_URL = "http://192.168.202.112:8000/api"; // hotspot HP
// export const API_BASE_URL = "https://laravel-2310016-20261.wasmer.app/api"; //deploy
// export const API_BASE_URL = "http://192.168.1.9:8000/api"; //Labor jayanusa
// export const API_BASE_URL = "http://192.168.1.24:8000/api"; // random wifi

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "").replace(
  /\/+$/,
  "",
);

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  PROFILE: `${API_BASE_URL}/profile`,

  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PASSWORD: `${API_BASE_URL}/profile/password`,
  UPDATE_PHOTO: `${API_BASE_URL}/profile/photo`,

  PRODUK: `${API_BASE_URL}/produk`,
  PRODUK_REFERENSI: `${API_BASE_URL}/produk/referensi`,
  KATEGORI: `${API_BASE_URL}/kategori`,
  SATUAN: `${API_BASE_URL}/satuan`,

  PELANGGAN: `${API_BASE_URL}/pelanggan`,
  SUPPLIER: `${API_BASE_URL}/supplier`,

  BARANG_MASUK: `${API_BASE_URL}/barang-masuk`,
  BARANG_MASUK_REFERENSI: `${API_BASE_URL}/barang-masuk/referensi`,

  LOGOUT: `${API_BASE_URL}/logout`,
};

export function getStorageImageUrl(path?: string | null): string | null {
  if (!path) return null;

  const trimmed = path.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\/+/, "").replace(/^storage\/+/i, "");

  return `${API_ORIGIN}/storage/${cleanPath}`;
}
