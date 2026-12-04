import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAuth } from "../context/AuthContext";
import { colors, ui } from "../theme";
import { messageOf } from "../services/api";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit() {
    if (busy) return;
    if (!email.trim() || !password) {
      setError("Preencha e-mail e senha.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await login(email, password);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <SafeAreaView style={[ui.screen, { backgroundColor: colors.cream }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
          <View style={[ui.content, { gap: 28 }]}>
            <View style={styles.brand}>
              <MaterialCommunityIcons
                name="book-open-page-variant"
                size={34}
                color={colors.cream}
              />
            </View>
            <View style={{ gap: 12 }}>
              <Text style={ui.eyebrow}>MEGAMIND · LÍNGUA PORTUGUESA</Text>
              <Text style={[ui.title, { fontSize: 40, lineHeight: 44 }]}>
                Conhecimento{"\n"}que abre portas.
              </Text>
              <Text style={ui.subtitle}>
                Seu banco de questões de Gramática e Literatura, agora com você.
              </Text>
            </View>
            <View style={[ui.card, { gap: 20 }]}>
              <Text style={[ui.title, { fontSize: 24 }]}>
                Entre para estudar
              </Text>
              {error ? (
                <Text style={ui.error} accessibilityRole="alert">
                  {error}
                </Text>
              ) : null}
              <View>
                <Text style={ui.label}>E-mail</Text>
                <TextInput
                  accessibilityLabel="E-mail"
                  style={ui.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="seu@email.com"
                  placeholderTextColor={colors.muted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  editable={!busy}
                />
              </View>
              <View>
                <Text style={ui.label}>Senha</Text>
                <View style={styles.password}>
                  <TextInput
                    accessibilityLabel="Senha"
                    style={[ui.input, { flex: 1, borderWidth: 0 }]}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Sua senha"
                    placeholderTextColor={colors.muted}
                    secureTextEntry={!visible}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="current-password"
                    editable={!busy}
                    onSubmitEditing={() => void submit()}
                    returnKeyType="go"
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      visible ? "Ocultar senha" : "Mostrar senha"
                    }
                    onPress={() => setVisible(!visible)}
                    style={{ padding: 14 }}
                  >
                    <MaterialCommunityIcons
                      name={visible ? "eye-off-outline" : "eye-outline"}
                      size={22}
                      color={colors.wine}
                    />
                  </Pressable>
                </View>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                style={[ui.button, busy && ui.disabled]}
                onPress={() => void submit()}
              >
                {busy ? (
                  <ActivityIndicator color={colors.cream} />
                ) : (
                  <Text style={ui.buttonText}>Entrar</Text>
                )}
              </Pressable>
            </View>
            <Text style={styles.footer}>Megamind @ SESI-SENAI</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  scroll: { flexGrow: 1, justifyContent: "center" },
  brand: {
    width: 64,
    height: 64,
    backgroundColor: colors.wine,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  password: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    overflow: "hidden",
  },
  footer: { color: colors.wine, fontSize: 12, textAlign: "center" },
});
