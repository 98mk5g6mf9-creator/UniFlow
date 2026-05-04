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
      <main className="mx-auto w-full max-w-[92rem] px-4 pb-20 pt-7 md:px-6 md:pt-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
