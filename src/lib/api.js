const BASE = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";
export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      credentials: "include",
      headers: options.body instanceof FormData ? undefined : { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
  } catch {
    throw new Error(`Cannot reach the server at ${BASE}. Make sure the Express backend is running (pizzahub-server, port 8000).`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
export const apiGet = (p) => api(p);
export const apiPost = (p, body) => api(p, { method: "POST", body: JSON.stringify(body || {}) });
export const apiPatch = (p, body) => api(p, { method: "PATCH", body: JSON.stringify(body || {}) });
export const apiDelete = (p) => api(p, { method: "DELETE" });
export async function uploadImage(file) {
  const form = new FormData(); form.append("image", file);
  return (await api("/api/upload/image", { method: "POST", body: form })).url;
}
export const money = (n) => `৳${Number(n || 0).toLocaleString("en-IN")}`;
export const fmtDate = (d) => (d ? new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "-");
