import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_ADMIN_COOKIE } from "@/lib/constants";
import { env, isDemoMode } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export { DEMO_ADMIN_COOKIE };

export type AdminSession = {
  email: string;
  mode: "demo" | "supabase";
};

/**
 * Resolve the current admin session.
 *
 * - Demo mode (no Supabase credentials): a signed-in flag cookie is enough and
 *   the credentials come from DEMO_ADMIN_EMAIL / DEMO_ADMIN_PASSWORD.
 * - Supabase mode: the user must be signed in *and* present in the
 *   `admin_users` allowlist. A normal customer account cannot reach /admin.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  if (isDemoMode) {
    const store = await cookies();
    if (store.get(DEMO_ADMIN_COOKIE)?.value === "1") {
      return { email: env.demoAdminEmail, mode: "demo" };
    }
    return null;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) return null;

  return { email: user.email ?? env.demoAdminEmail, mode: "supabase" };
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export function isDemoCredentials(email: string, password: string) {
  return (
    email.trim().toLowerCase() === env.demoAdminEmail.toLowerCase() &&
    password === env.demoAdminPassword
  );
}
