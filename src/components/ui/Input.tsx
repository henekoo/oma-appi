import { TextInput, type TextInputProps } from "react-native";
import { useThemeColors } from "@/hooks/use-theme";
import { Text } from "./Text";
import { cn } from "@/lib/cn";

type Props = TextInputProps & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className, style, ...props }: Props) {
  const colors = useThemeColors();

  return (
    <>
      {label ? (
        <Text variant="label" className="mb-2">
          {label}
        </Text>
      ) : null}
      <TextInput
        className={cn("min-h-12 rounded-xl px-4 text-base", className)}
        placeholderTextColor={colors.muted}
        style={[
          {
            backgroundColor: colors.input,
            borderWidth: 1,
            borderColor: error ? colors.destructive : colors.inputBorder,
            color: colors.foreground,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <Text variant="caption" style={{ color: colors.destructive }} className="mt-1">
          {error}
        </Text>
      ) : null}
    </>
  );
}
