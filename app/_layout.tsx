import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* White clock and battery icons on iOS; ScreenHeader sets them on Android */}
      <Stack.Screen name="index" options={{ statusBarStyle: "light" }} />
      <Stack.Screen name="settings" options={{ statusBarStyle: "light" }} />
    </Stack>
  );
}
