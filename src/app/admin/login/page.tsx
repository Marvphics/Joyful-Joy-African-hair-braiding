import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth";
import { env, isDemoMode } from "@/lib/env";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <div className="flex min-h-screen flex-col bg-canvas-deep/40">
      <div className="container-page flex flex-1 items-center justify-center py-12">
        <div className="w-full max-w-md border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-9">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.13em] text-ink-soft transition-colors hover:text-brand"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to the salon site
          </Link>
          <p className="mt-6 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-brand">
            Joyful Joy · Salon admin
          </p>
          <h1 className="mt-2 font-display text-[2rem] leading-tight tracking-[-0.04em] text-ink">
            Sign in
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            This area is private. Appointments, prices and website content live
            here.
          </p>

          <div className="mt-7">
            <LoginForm
              hint={
                isDemoMode
                  ? `Demo mode is active. Use ${env.demoAdminEmail} / ${env.demoAdminPassword}. Add Supabase credentials to use real accounts.`
                  : "Use the email and password for an account listed in admin_users."
              }
            />
          </div>

          <p className="mt-6 border-t border-border pt-4 text-[0.65rem] leading-relaxed text-ink-soft">
            Access is limited to the salon owner and authorised staff. Customer
            accounts cannot open this area.
          </p>
        </div>
      </div>
    </div>
  );
}
