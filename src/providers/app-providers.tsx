import { useColorScheme } from "react-native";
import { useEffect, type ReactNode } from "react";
import { QueryProvider } from "@/lib/query-client";
import { useAuthBootstrap } from "@/hooks/use-auth";
import { useNetworkSync } from "@/hooks/use-network";
import { useUiStore } from "@/stores/ui-store";

function AuthBootstrap({ children }: { children: ReactNode }) {
  useAuthBootstrap();
  useNetworkSync();
  return <>{children}</>;
}

function ThemeSync({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const setColorScheme = useUiStore((s) => s.setColorScheme);

  useEffect(() => {
    setColorScheme(systemScheme === "dark" ? "dark" : "light");
  }, [setColorScheme, systemScheme]);

  return <>{children}</>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <AuthBootstrap>
        <ThemeSync>{children}</ThemeSync>
      </AuthBootstrap>
    </QueryProvider>
  );
}
