import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { colors, ui } from "../theme";

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};
export function FilterSelect({ label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false);
  function select(next: string) {
    onChange(next);
    setOpen(false);
  }
  return (
    <View>
      <Text style={ui.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || "Todos"}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(true)}
        style={styles.select}
      >
        <Text style={[ui.body, { flex: 1 }]}>{value || "Todos"}</Text>
        <MaterialCommunityIcons
          name="chevron-down"
          size={22}
          color={colors.wine}
        />
      </Pressable>
      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.backdrop}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar opções"
            style={StyleSheet.absoluteFill}
            onPress={() => setOpen(false)}
          />
          <SafeAreaView
            edges={["bottom"]}
            style={styles.sheet}
            accessibilityViewIsModal
          >
            <View style={styles.heading}>
              <Text style={[ui.title, { fontSize: 24 }]}>{label}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fechar opções"
                onPress={() => setOpen(false)}
                style={{ padding: 12 }}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={colors.wine}
                />
              </Pressable>
            </View>
            <FlatList
              data={["", ...options]}
              keyExtractor={(item) => item || "todos"}
              renderItem={({ item }) => (
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: value === item }}
                  onPress={() => select(item)}
                  style={[
                    styles.option,
                    value === item && { backgroundColor: colors.cream },
                  ]}
                >
                  <Text style={[ui.body, { flex: 1 }]}>{item || "Todos"}</Text>
                  {value === item && (
                    <MaterialCommunityIcons
                      name="check"
                      size={22}
                      color={colors.wine}
                    />
                  )}
                </Pressable>
              )}
            />
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  select: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    gap: 8,
    minHeight: 52,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(20, 5, 8, 0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    maxHeight: "80%",
    backgroundColor: colors.paper,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  heading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  option: {
    padding: 16,
    borderRadius: 12,
    minHeight: 52,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
});
