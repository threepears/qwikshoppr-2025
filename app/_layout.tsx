import { Stack } from "expo-router";
import { ColorSchemeProvider } from "@/hooks/useColorScheme";

export default function RootLayout() {
  return (
    <ColorSchemeProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* White clock and battery icons on iOS; ScreenHeader sets them on Android */}
        <Stack.Screen name="index" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="settings" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="separator-word" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="color-scheme" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="button-color" options={{ statusBarStyle: "light" }} />
      </Stack>
    </ColorSchemeProvider>
  );
}
