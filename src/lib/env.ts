const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
const rawSupabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

export const env = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  supabaseUrl: rawSupabaseUrl,
  supabaseAnonKey: rawSupabaseAnonKey,
  supabaseServiceRoleKey:
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "",
  resendApiKey: process.env.RESEND_API_KEY?.trim() ?? "",
  emailFrom:
    process.env.EMAIL_FROM?.trim() ||
    "Joyful Joy <onboarding@resend.dev>",
  salonNotificationEmail:
    process.env.SALON_NOTIFICATION_EMAIL?.trim() ?? "",
  demoAdminEmail:
    process.env.DEMO_ADMIN_EMAIL?.trim() || "admin@joyfuljoy.demo",
  demoAdminPassword:
    process.env.DEMO_ADMIN_PASSWORD?.trim() || "joyfuljoy-demo",
};

export const isSupabaseConfigured =
  Boolean(env.supabaseUrl && env.supabaseAnonKey);

export const isEmailConfigured = Boolean(env.resendApiKey);

/**
 * When Supabase is not configured the app runs on a curated in-memory dataset
 * so the whole product (including the admin dashboard) can be reviewed before
 * the real project is connected. Nothing in demo mode is production data.
 */
export const isDemoMode = !isSupabaseConfigured;
