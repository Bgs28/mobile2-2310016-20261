import { Stack } from "expo-router";

export default function PelangganLayout() {
  return (
    <Stack screenOptions={{ headerShown: true, headerBackTitle: "Kembali" }}>
      <Stack.Screen name="index" options={{ title: "Pelanggan" }} />
      <Stack.Screen name="form" options={{ title: "Form Pelanggan" }} />
    </Stack>
  );
}
