import { Redirect, Stack } from "expo-router";
import { useAuthStore } from "@/stores/auth-store";

export default function AppLayout() {
  const session = useAuthStore((s) => s.session);

  if (!session) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="observation/new"
        options={{ title: "New observation", presentation: "modal" }}
      />
      <Stack.Screen name="observation/[id]" options={{ title: "Observation" }} />
    </Stack>
  );
}
