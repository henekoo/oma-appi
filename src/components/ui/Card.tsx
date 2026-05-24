import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/cn";
import { useThemeColors } from "@/hooks/use-theme";

export function Card({ className, style, ...props }: ViewProps) {
  const colors = useThemeColors();

  return (
    <View
      className={cn("rounded-2xl p-4", className)}
      style={[
        {
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: colors.cardBorder,
        },
        style,
      ]}
      {...props}
    />
  );
}
