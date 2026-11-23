import { AuthProvider, useAuth } from "@/auth";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack, Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
SplashScreen.preventAutoHideAsync();

function Root() {
  const { user, loading } = useAuth();
  if (loading) return null; // or a splash/spinner

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function TabLayout() {
  return (
    <AuthProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#000000",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Campains",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "home-sharp" : "home-outline"}
                color={color as string}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="world"
          options={{
            title: "world",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={"earth-outline"}
                color={color as string}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="script"
          options={{
            title: "script",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={"document-text-outline"}
                color={color as string}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="maps"
          options={{
            title: "maps",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={"map-outline"}
                color={color as string}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="NPCs"
          options={{
            title: "NPCs",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={"body-outline"}
                color={color as string}
                size={24}
              />
            ),
          }}
        />
      </Tabs>
    </AuthProvider>
  );
}
