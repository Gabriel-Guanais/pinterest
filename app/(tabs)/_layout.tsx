import { Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ tabBarActiveTintColor: "#EE4D2D", headerShown: false }}
    >
      {/* 1. ABA HOME (Ficheiro index.tsx) */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />

      {/* 2. ABA OFICIAIS (Ficheiro oficiais.tsx) */}
      <Tabs.Screen
        name="oficiais" // Nome tem de ser igual ao ficheiro oficiais.tsx
        options={{
          title: "Oficiais",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="check-circle" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="busca" // Nome tem de ser igual ao ficheiro oficiais.tsx
        options={{
          title: "Oficiais",
          tabBarIcon: ({ color }) => (
            <Ionicons name="search" size={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
