import type { ReactNode } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="hero-glow pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div className="grid-bg pointer-events-none fixed inset-0 z-0 opacity-60" aria-hidden />
      <Nav />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
