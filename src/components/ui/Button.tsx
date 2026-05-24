import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
} from "react-native";
import { cn } from "@/lib/cn";
import { useThemeColors } from "@/hooks/use-theme";
import { Text } from "./Text";

type Variant = "primary" | "secondary" | "ghost" | "destructive";

type Props = PressableProps & {
  title: string;
  variant?: Variant;
  loading?: boolean;
};

export function Button({
  title,
  variant = "primary",
  loading,
  disabled,
  className,
  ...props
}: Props) {
  const colors = useThemeColors();
  const isDisabled = disabled || loading;

  const bg =
    variant === "primary"
      ? colors.primary
      : variant === "destructive"
        ? colors.destructive
        : variant === "secondary"
          ? colors.input
          : "transparent";

  const textColor =
    variant === "primary" || variant === "destructive"
      ? colors.primaryForeground
      : colors.foreground;

  return (
    <Pressable
      className={cn(
        "min-h-12 items-center justify-center rounded-xl px-4",
        isDisabled && "opacity-50",
        className,
      )}
      style={{ backgroundColor: bg }}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={{ color: textColor, fontWeight: "600" }}>{title}</Text>
      )}
    </Pressable>
  );
}
