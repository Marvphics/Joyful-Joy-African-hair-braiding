"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  Clock,
  Images,
  LayoutDashboard,
  Menu,
  MessageSquareQuote,
  Scissors,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/app/admin/actions";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/services", label: "Services", icon: Scissors },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/availability", label: "Availability", icon: Clock },
  { href: "/admin/settings", label: "Website settings", icon: Settings },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = (
    <nav className="flex flex-1 flex-col gap-0.5">
      {nav.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 text-[0.78rem] font-medium transition-colors",
              active
                ? "bg-canvas text-ink"
                : "text-canvas/65 hover:bg-canvas/10 hover:text-canvas",
            )}
          >
            <item.icon className="size-4 shrink-0" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="hidden w-60 shrink-0 flex-col bg-ink lg:flex">
        <div className="border-b border-canvas/10 px-5 py-5">
          <Link href="/" className="block">
            <span className="font-display text-lg tracking-[-0.02em] text-canvas">
              Joyful Joy
            </span>
            <span className="mt-0.5 block text-[0.55rem] uppercase tracking-[0.18em] text-canvas/45">
              Salon admin
            </span>
          </Link>
        </div>
        <div className="flex flex-1 flex-col px-2 py-4">{items}</div>
        <div className="border-t border-canvas/10 p-4">
          <p className="truncate text-[0.65rem] text-canvas/50">{email}</p>
          <form action={logoutAction} className="mt-3">
            <button
              type="submit"
              className="w-full border border-canvas/20 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-canvas/80 transition-colors hover:border-brand hover:text-brand"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex items-center justify-between border-b border-border bg-ink px-4 py-3 lg:hidden">
        <Link href="/" className="font-display text-base text-canvas">
          Joyful Joy <span className="text-canvas/40">/ admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center border border-canvas/20 text-canvas"
          aria-label="Open admin menu"
        >
          <Menu className="size-4" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setOpen(false)}
            aria-label="Close admin menu"
          />
          <div className="relative ml-auto flex h-full w-72 flex-col bg-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-canvas/10 px-4 py-4">
              <span className="font-display text-lg text-canvas">Admin</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-9 items-center justify-center border border-canvas/20 text-canvas"
                aria-label="Close admin menu"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex flex-1 flex-col px-2 py-3">{items}</div>
            <div className="border-t border-canvas/10 p-4">
              <p className="truncate text-[0.65rem] text-canvas/50">{email}</p>
              <form action={logoutAction} className="mt-3">
                <button
                  type="submit"
                  className="w-full border border-canvas/20 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-canvas/80"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
