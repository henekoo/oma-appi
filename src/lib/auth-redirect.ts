import * as Linking from "expo-linking";
import { supabase } from "@/lib/supabase";

export function getAuthRedirectUrl(): string {
  return Linking.createURL("/(auth)/callback");
}

function getParamsFromUrl(url: string): Record<string, string> {
  const parsed = Linking.parse(url);
  const params: Record<string, string> = {};

  if (parsed.queryParams) {
    for (const [key, value] of Object.entries(parsed.queryParams)) {
      if (typeof value === "string") params[key] = value;
    }
  }

  const hashIndex = url.indexOf("#");
  if (hashIndex >= 0) {
    const hash = url.slice(hashIndex + 1);
    const search = new URLSearchParams(hash);
    search.forEach((value, key) => {
      params[key] = value;
    });
  }

  return params;
}

export async function createSessionFromUrl(url: string): Promise<boolean> {
  const params = getParamsFromUrl(url);
  const errorCode = params.error_code ?? params.error;
  if (errorCode) {
    throw new Error(errorCode);
  }

  const access_token = params.access_token;
  const refresh_token = params.refresh_token;

  if (!access_token || !refresh_token) {
    return false;
  }

  const { error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });

  if (error) throw error;
  return true;
}
