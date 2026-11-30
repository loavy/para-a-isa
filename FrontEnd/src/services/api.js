const API_BASE_URL = import.meta.env.DEV
  ? ""
  : import.meta.env.VITE_API_URL || "https://portugues-back.vercel.app";

export function apiUrl(path) {
  return `${API_BASE_URL}${path}`;
}
