import { Text as RNText, type TextProps } from "react-native";
import { cn } from "@/lib/cn";
import { useThemeColors } from "@/hooks/use-theme";

type Props = TextProps & {
  variant?: "title" | "subtitle" | "body" | "caption" | "label";
  muted?: boolean;
};

const variantClass = {
  title: "text-2xl font-bold",
  subtitle: "text-lg font-semibold",
  body: "text-base",
  caption: "text-sm",
  label: "text-sm font-medium",
};

export function Text({
  variant = "body",
  muted,
  className,
  style,
  ...props
}: Props) {
  const colors = useThemeColors();

  return (
    <RNText
      className={cn(variantClass[variant], className)}
      style={[{ color: muted ? colors.muted : colors.foreground }, style]}
      {...props}
    />
  );
}
