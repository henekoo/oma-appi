import { SafeAreaView, type SafeAreaViewProps } from "react-native-safe-area-context";
import { cn } from "@/lib/cn";
import { useThemeColors } from "@/hooks/use-theme";

export function Screen({ className, style, ...props }: SafeAreaViewProps) {
  const colors = useThemeColors();

  return (
    <SafeAreaView
      className={cn("flex-1 px-4", className)}
      style={[{ backgroundColor: colors.background }, style]}
      {...props}
    />
  );
}
