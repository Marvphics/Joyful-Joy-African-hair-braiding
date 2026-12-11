import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, isSupabaseConfigured } from "@/lib/env";

/**
 * Credential-less client for public reads and anonymous appointment inserts.
 * RLS policies on the database decide what it can touch.
 */
let publicClient: SupabaseClient | null = null;

export function createSupabasePublicClient() {
  if (!isSupabaseConfigured) return null;
  if (!publicClient) {
    publicClient = createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return publicClient;
}

/**
 * Elevates past RLS. Only used for server-side maintenance tasks (for example
 * sending the salon a notification) and never exposed to the browser.
 */
export function createSupabaseAdminClient() {
  if (!isSupabaseConfigured || !env.supabaseServiceRoleKey) return null;
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
