export const colors = {
  light: {
    background: "#f8fafc",
    foreground: "#0f172a",
    card: "#ffffff",
    cardBorder: "#e2e8f0",
    muted: "#64748b",
    primary: "#16a34a",
    primaryForeground: "#ffffff",
    destructive: "#dc2626",
    input: "#f1f5f9",
    inputBorder: "#cbd5e1",
  },
  dark: {
    background: "#0f172a",
    foreground: "#f8fafc",
    card: "#1e293b",
    cardBorder: "#334155",
    muted: "#94a3b8",
    primary: "#4ade80",
    primaryForeground: "#052e16",
    destructive: "#f87171",
    input: "#1e293b",
    inputBorder: "#475569",
  },
} as const;

export type ColorScheme = keyof typeof colors;
