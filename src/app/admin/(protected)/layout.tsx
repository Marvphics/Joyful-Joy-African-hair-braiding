import type { ReactNode } from "react";
import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: { default: "Salon admin", template: "%s | Joyful Joy admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-canvas-deep/30 lg:flex-row">
      <AdminNav email={session.email} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="hidden border-b border-border bg-canvas/80 px-8 py-3 lg:block">
          <div className="flex items-center justify-between text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            <span>
              {session.mode === "demo" ? "Demo data · not live" : "Live salon data"}
            </span>
            <a href="/" target="_blank" rel="noreferrer" className="hover:text-brand">
              View public site ↗
            </a>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
