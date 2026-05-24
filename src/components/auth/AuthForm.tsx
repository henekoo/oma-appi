import { useState } from "react";
import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";

type Mode = "sign-in" | "sign-up";

type Props = {
  mode: Mode;
  onSubmit: (email: string, password: string) => Promise<void | { needsEmailConfirmation?: boolean }>;
  onEmailConfirmationSent?: (email: string) => void;
};

export function AuthForm({ mode, onSubmit, onEmailConfirmationSent }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await onSubmit(email.trim(), password);
      if (
        mode === "sign-up" &&
        result &&
        typeof result === "object" &&
        "needsEmailConfirmation" in result &&
        result.needsEmailConfirmation
      ) {
        onEmailConfirmationSent?.(email.trim());
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="gap-4">
      <Text variant="title">
        {mode === "sign-in" ? "Welcome back" : "Create account"}
      </Text>
      <Text muted>
        {mode === "sign-in"
          ? "Sign in to sync your plant observations."
          : "Join Plant Observe to record sightings."}
      </Text>
      <Input
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
      />
      <Input
        label="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
      />
      {error ? <Text style={{ color: "#dc2626" }}>{error}</Text> : null}
      <Button
        title={mode === "sign-in" ? "Sign in" : "Sign up"}
        loading={loading}
        onPress={() => void handleSubmit()}
      />
    </View>
  );
}
