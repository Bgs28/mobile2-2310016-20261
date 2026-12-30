import { API_ENDPOINTS } from "@/config/api";

export interface SupplierData {
  id: number;
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak: string;
  no_hp: string | null;
  alamat: string | null;
  email: string | null;
}

export interface SupplierPayload {
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak: string;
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

export async function getSupplier(
  token: string,
  search = "",
): Promise<SupplierData[]> {
  const url = search
    ? `${API_ENDPOINTS.SUPPLIER}?search=${encodeURIComponent(search)}`
    : API_ENDPOINTS.SUPPLIER;
  const json = await request(url, token, { method: "GET" });
  return json.data;
}

export async function createSupplier(token: string, payload: SupplierPayload) {
  return request(API_ENDPOINTS.SUPPLIER, token, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateSupplier(
  token: string,
  id: number,
  payload: SupplierPayload,
) {
  return request(`${API_ENDPOINTS.SUPPLIER}/${id}`, token, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteSupplier(token: string, id: number) {
  return request(`${API_ENDPOINTS.SUPPLIER}/${id}`, token, {
    method: "DELETE",
  });
}
