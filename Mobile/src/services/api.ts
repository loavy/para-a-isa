import { Platform } from "react-native";

const developmentUrl =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";
const publishedWeb = Platform.OS === "web" && !__DEV__;
export const API_URL = (
  process.env.EXPO_PUBLIC_API_URL || (publishedWeb ? "" : developmentUrl)
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
type Options = {
  method?: string;
  body?: unknown;
  token?: string;
  signal?: AbortSignal;
};
export async function request<T>(
  path: string,
  options: Options = {},
): Promise<T> {
  if (!API_URL && Platform.OS === "web") {
    throw new Error(
      "Defina EXPO_PUBLIC_API_URL com a URL pública da API na Vercel e publique novamente o aplicativo.",
    );
  }
  const controller = new AbortController();
  const abort = () => controller.abort();
  options.signal?.addEventListener("abort", abort, { once: true });
  if (options.signal?.aborted) controller.abort();
  const timeout = setTimeout(abort, 20000);
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: options.method || "GET",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      },
      ...(options.body ? { body: JSON.stringify(options.body) } : {}),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok)
      throw new ApiError(
        data?.mensagem || "Não foi possível concluir a solicitação.",
        response.status,
      );
    if (data === null)
      throw new Error(
        "O servidor enviou uma resposta inesperada. Tente novamente.",
      );
    return data as T;
  } catch (error) {
    if (options.signal?.aborted) throw error;
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted)
      throw new Error("O servidor demorou para responder. Tente novamente.");
    if (error instanceof TypeError)
      throw new Error(
        "Não foi possível conectar à API. Verifique sua conexão e o endereço do servidor.",
      );
    throw error;
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abort);
  }
}
export function imageUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_URL}/assets/${encodeURIComponent(path.replace(/\\/g, "/").split("/").pop() || "")}`;
}
export function messageOf(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Ocorreu um erro. Tente novamente.";
}
