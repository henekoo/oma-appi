import { Link } from "expo-router";
import { View } from "react-native";
import { AuthForm } from "@/components/auth/AuthForm";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { signIn } from "@/hooks/use-auth";
import { useThemeColors } from "@/hooks/use-theme";

export default function SignInScreen() {
  const colors = useThemeColors();

  return (
    <Screen className="justify-center">
      <AuthForm mode="sign-in" onSubmit={signIn} />
      <View className="mt-6 flex-row justify-center gap-1">
        <Text muted>No account?</Text>
        <Link href="/(auth)/sign-up">
          <Text style={{ color: colors.primary, fontWeight: "600" }}>
            Sign up
          </Text>
        </Link>
      </View>
    </Screen>
  );
}
