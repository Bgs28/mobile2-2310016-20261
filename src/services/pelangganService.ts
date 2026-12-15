import { API_ENDPOINTS } from "@/config/api";

export interface PelangganData {
  id: number;
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp: string | null;
  alamat: string | null;
  email: string | null;
}

export interface PelangganPayload {
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp?: string;
  alamat?: string;
  email?: string;
}

async function request(url: string, token: string, options: RequestInit = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Terjadi kesalahan pada server.");
  }
  return json;
}

export async function getPelanggan(
  token: string,
  search = "",
): Promise<PelangganData[]> {
  const url = search
    ? `${API_ENDPOINTS.PELANGGAN}?search=${encodeURIComponent(search)}`
    : API_ENDPOINTS.PELANGGAN;
  const json = await request(url, token, { method: "GET" });
  return json.data;
}

export async function createPelanggan(
  token: string,
  payload: PelangganPayload,
) {
  return request(API_ENDPOINTS.PELANGGAN, token, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updatePelanggan(
  token: string,
  id: number,
  payload: PelangganPayload,
) {
  return request(`${API_ENDPOINTS.PELANGGAN}/${id}`, token, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deletePelanggan(token: string, id: number) {
  return request(`${API_ENDPOINTS.PELANGGAN}/${id}`, token, {
    method: "DELETE",
  });
}
