import { router } from "expo-router";
import * as Linking from "expo-linking";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { createSessionFromUrl } from "@/lib/auth-redirect";
import { Loading } from "@/components/ui/Loading";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";

export default function AuthCallbackScreen() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleUrl = async (url: string) => {
      try {
        const ok = await createSessionFromUrl(url);
        if (ok) {
          router.replace("/(app)/(tabs)");
          return;
        }
        setError("Invalid confirmation link. Request a new email and try again.");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not verify your email.");
      }
    };

    const sub = Linking.addEventListener("url", ({ url }) => {
      void handleUrl(url);
    });

    void Linking.getInitialURL().then((url) => {
      if (url) void handleUrl(url);
    });

    return () => sub.remove();
  }, []);

  if (!error) {
    return <Loading />;
  }

  return (
    <Screen className="justify-center gap-4">
      <Text variant="title">Email verification</Text>
      <Text muted>{error}</Text>
      <Button title="Back to sign in" onPress={() => router.replace("/(auth)/sign-in")} />
    </Screen>
  );
}
