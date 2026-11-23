import * as SplashScreen from "expo-splash-screen";

import { Stack } from "expo-router";
SplashScreen.preventAutoHideAsync();

import { AuthProvider } from "@/auth"; // uprav cestu

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </AuthProvider>
  );
}
