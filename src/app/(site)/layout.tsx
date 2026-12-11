import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileBookBar } from "@/components/site/mobile-book-bar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1 pb-20 sm:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileBookBar />
    </div>
  );
}
