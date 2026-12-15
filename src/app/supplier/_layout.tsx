import { Stack } from "expo-router";

export default function SupplierLayout() {
  return (
    <Stack screenOptions={{ headerShown: true, headerBackTitle: "Kembali" }}>
      <Stack.Screen name="index" options={{ title: "Supplier" }} />
      <Stack.Screen name="form" options={{ title: "Form Supplier" }} />
    </Stack>
  );
}
