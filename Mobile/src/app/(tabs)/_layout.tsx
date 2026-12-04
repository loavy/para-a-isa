import { Tabs } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { colors } from "../../theme";
import { LogoutButton } from "../../components/LogoutButton";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.cream },
        headerTintColor: colors.wine,
        headerTitleStyle: { fontWeight: "800" },
        headerRight: () => <LogoutButton />,
        tabBarActiveTintColor: colors.wine,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: colors.line,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Banco de Questões",
          tabBarLabel: "Início",
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="home-outline"
              color={focused ? colors.wine : colors.muted}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="gramatica"
        options={{
          title: "Gramática",
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="format-letter-case"
              color={focused ? colors.wine : colors.muted}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="literatura"
        options={{
          title: "Literatura",
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="book-open-variant"
              color={focused ? colors.wine : colors.muted}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
