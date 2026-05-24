import { ActivityIndicator, View } from "react-native";
import { useThemeColors } from "@/hooks/use-theme";

export function Loading() {
  const colors = useThemeColors();

  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}
