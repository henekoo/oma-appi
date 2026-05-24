import { Link } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { AuthForm } from "@/components/auth/AuthForm";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { signUp } from "@/hooks/use-auth";
import { useThemeColors } from "@/hooks/use-theme";

export default function SignUpScreen() {
  const colors = useThemeColors();
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  if (pendingEmail) {
    return (
      <Screen className="justify-center gap-3">
        <Text variant="title">Check your email</Text>
        <Text muted>
          We sent a confirmation link to {pendingEmail}. Open it on this device
          to activate your account, then sign in.
        </Text>
        <Link href="/(auth)/sign-in">
          <Text style={{ color: colors.primary, fontWeight: "600" }}>
            Back to sign in
          </Text>
        </Link>
      </Screen>
    );
  }

  return (
    <Screen className="justify-center">
      <AuthForm
        mode="sign-up"
        onSubmit={signUp}
        onEmailConfirmationSent={setPendingEmail}
      />
      <View className="mt-6 flex-row justify-center gap-1">
        <Text muted>Already have an account?</Text>
        <Link href="/(auth)/sign-in">
          <Text style={{ color: colors.primary, fontWeight: "600" }}>
            Sign in
          </Text>
        </Link>
      </View>
    </Screen>
  );
}
