import { colors } from "@/constants/theme";
import { useUiStore } from "@/stores/ui-store";

export function useThemeColors() {
  const colorScheme = useUiStore((s) => s.colorScheme);
  return colors[colorScheme];
}

export function useColorScheme() {
  return useUiStore((s) => s.colorScheme);
}
