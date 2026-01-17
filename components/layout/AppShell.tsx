import type { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10 md:px-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
