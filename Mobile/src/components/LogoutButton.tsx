import { Alert, Pressable, Text } from "react-native";
import { useAuth } from "../context/AuthContext";
import { messageOf } from "../services/api";
import { colors } from "../theme";

export function LogoutButton() {
  const { logout } = useAuth();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        void logout().catch((err) =>
          Alert.alert("Não foi possível sair", messageOf(err)),
        )
      }
      style={{ padding: 12, minHeight: 44 }}
    >
      <Text style={{ color: colors.wine, fontWeight: "700" }}>Sair</Text>
    </Pressable>
  );
}
