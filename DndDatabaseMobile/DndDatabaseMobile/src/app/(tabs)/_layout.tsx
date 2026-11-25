import { useAuth } from "@/auth";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Image, StyleSheet, View } from "react-native";
SplashScreen.preventAutoHideAsync();

function AccountIcon({ focused, color }: { focused: boolean; color: string }) {
  const { user } = useAuth();

  if (!user?.photoURL) {
    return (
      <Ionicons
        name={focused ? "person-circle" : "person-circle-outline"}
        color={color}
        size={26}
      />
    );
  }

  return (
    <View style={[styles.ring, focused && { borderColor: color }]}>
      <Image source={{ uri: user.photoURL }} style={styles.avatar} />
    </View>
  );
}

export default function TabLayout() {
  const { user } = useAuth();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#000000",
      }}
    >
      <Tabs.Protected guard={!!user}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Campaigns",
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
      </Tabs.Protected>
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color, focused }) => (
            <AccountIcon focused={focused} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  ring: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: { width: 22, height: 22, borderRadius: 11 },
});
