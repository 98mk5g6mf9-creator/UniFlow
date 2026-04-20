"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuthSession } from "../../hooks/useAuthSession";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function AccountMenu() {
  const router = useRouter();
  const { user, isLoading } = useAuthSession();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    setIsOpen(false);
    router.push("/");
    router.refresh();
  };

  if (isLoading) {
    return <div className="h-10 w-10 rounded-full border border-[#d7ddd8] bg-white/70" />;
  }

  if (!user) {
    return null;
  }

  return (
    <div ref={containerRef} className="relative z-[60]">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label="Apri menu account"
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d7ddd8] bg-white/82 text-sm font-semibold text-[#2f312f] shadow-[0_10px_20px_rgba(80,86,80,0.08)] transition hover:border-[#cfd8d2] hover:bg-white"
      >
        {getInitials(user.name)}
      </button>

      {isOpen ? (
        <div className="absolute right-0 top-[calc(100%+0.65rem)] z-[70] w-64 rounded-[1.25rem] border border-white/80 bg-[rgba(255,255,255,0.95)] p-3 shadow-[0_18px_42px_rgba(92,105,98,0.16)] backdrop-blur-xl">
          <div className="border-b border-[#e7ece8] px-2 pb-3">
            <p className="truncate text-sm font-semibold text-[#2a2c2a]">{user.name}</p>
            <p className="truncate text-xs text-[#676d67]">{user.email}</p>
          </div>

          <div className="mt-2 flex flex-col gap-1">
            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="rounded-[0.95rem] px-3 py-2 text-sm text-[#3e443f] transition hover:bg-[#f3f6f3]"
            >
              Profilo
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-[0.95rem] px-3 py-2 text-left text-sm text-[#3e443f] transition hover:bg-[#f3f6f3]"
            >
              Logout
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
