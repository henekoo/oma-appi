import { Linking, View } from "react-native";
import { router } from "expo-router";
import { hasMapboxToken } from "@/constants/map";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { signOut } from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";
import { useUiStore } from "@/stores/ui-store";
import { useOfflineStore } from "@/stores/offline-store";

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const colorScheme = useUiStore((s) => s.colorScheme);
  const toggleColorScheme = useUiStore((s) => s.toggleColorScheme);
  const isOnline = useOfflineStore((s) => s.isOnline);
  const pendingCount = useOfflineStore((s) => s.pendingCount);

  const handleSignOut = async () => {
    await signOut();
    router.replace("/(auth)/sign-in");
  };

  return (
    <Screen className="pt-2">
      <Text variant="title" className="mb-4">
        Profile
      </Text>

      <Card className="mb-4 gap-2">
        <Text variant="subtitle">{user?.email ?? "Signed in"}</Text>
        <Text muted>User ID: {user?.id ?? "—"}</Text>
        <Text muted>
          Network: {isOnline ? "Online" : "Offline"}
          {pendingCount > 0 ? ` · ${pendingCount} pending` : ""}
        </Text>
      </Card>

      <Card className="mb-4 gap-2">
        <Text variant="subtitle">Map</Text>
        <Text muted>
          {hasMapboxToken()
            ? "Mapbox outdoors tiles are enabled."
            : "Using CARTO fallback tiles. Add a Mapbox public token for outdoors style."}
        </Text>
        <Button
          title="Create Mapbox access token"
          variant="secondary"
          onPress={() =>
            void Linking.openURL("https://account.mapbox.com/access-tokens/create/")
          }
        />
      </Card>

      <View className="gap-3">
        <Button
          title={`Theme: ${colorScheme === "light" ? "Light" : "Dark"} (tap to toggle)`}
          variant="secondary"
          onPress={toggleColorScheme}
        />
        <Button title="Sign out" variant="destructive" onPress={() => void handleSignOut()} />
      </View>
    </Screen>
  );
}
