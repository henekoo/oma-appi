import { create } from "zustand";
import type { ColorScheme } from "@/constants/theme";

type UiState = {
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
  toggleColorScheme: () => void;
};

export const useUiStore = create<UiState>((set, get) => ({
  colorScheme: "light",
  setColorScheme: (colorScheme) => set({ colorScheme }),
  toggleColorScheme: () =>
    set({
      colorScheme: get().colorScheme === "light" ? "dark" : "light",
    }),
}));
