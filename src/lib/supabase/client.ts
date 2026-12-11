import {
  createBrowserClient,
  type CookieOptions,
} from "@supabase/ssr";
import { env, isSupabaseConfigured } from "@/lib/env";

export function createSupabaseBrowserClient() {
  if (!isSupabaseConfigured) return null;

  return createBrowserClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookieOptions: {
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    } as CookieOptions,
  });
}
