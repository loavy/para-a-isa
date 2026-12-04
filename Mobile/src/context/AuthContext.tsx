import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import * as SessionStorage from "../services/sessionStorage";
import { Alert } from "react-native";
import { ApiError, messageOf, request } from "../services/api";

const TOKEN_KEY = "hub.jwt";
type Auth = {
  token: string | null;
  loading: boolean;
  error: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  restore: () => Promise<void>;
  handleError: (error: unknown) => void;
};
const AuthContext = createContext<Auth | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const loadSavedSession = useCallback(() => {
    return SessionStorage.getItemAsync(TOKEN_KEY)
      .then(async (saved) => {
        if (saved) {
          try {
            await request("/api/auth/sessao", { token: saved });
            setToken(saved);
          } catch (err) {
            if (err instanceof ApiError && err.status === 401) {
              await SessionStorage.deleteItemAsync(TOKEN_KEY);
              setToken(null);
            } else throw err;
          }
        }
        setError("");
      })
      .catch((err) => {
        setError(messageOf(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  useEffect(() => {
    void loadSavedSession();
  }, [loadSavedSession]);
  const restore = useCallback(() => {
    setLoading(true);
    setError("");
    return loadSavedSession();
  }, [loadSavedSession]);
  const logout = useCallback(async () => {
    await SessionStorage.deleteItemAsync(TOKEN_KEY);
    setToken(null);
    setError("");
  }, []);
  const handleError = useCallback((err: unknown) => {
    if (err instanceof ApiError && err.status === 401) {
      setToken(null);
      void SessionStorage.deleteItemAsync(TOKEN_KEY).catch(() => {
        Alert.alert(
          "Sessão encerrada",
          "Não foi possível apagar a sessão salva. Entre novamente.",
        );
      });
    }
  }, []);
  async function login(email: string, password: string) {
    const data = await request<{ token: string }>("/api/auth/login", {
      method: "POST",
      body: { email: email.trim(), password },
    });
    if (!data.token || typeof data.token !== "string")
      throw new Error("A API não retornou um token de acesso.");
    await SessionStorage.setItemAsync(TOKEN_KEY, data.token);
    setToken(data.token);
  }
  return (
    <AuthContext.Provider
      value={{ token, loading, error, login, logout, restore, handleError }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("AuthProvider não encontrado.");
  return value;
}
