"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuthSession } from "../../hooks/useAuthSession";
import { useProfile } from "../../hooks/useProfile";
import { getProfileDisplayName, getProfileInitials } from "../../lib/profile-utils";

export default function AccountMenu() {
  const router = useRouter();
  const { user, isLoading } = useAuthSession();
  const profile = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const avatarSrc = profile.avatarUrl;
  const avatarLabel = getProfileDisplayName(profile) || user?.name || "Profilo";
  const avatarInitials = getProfileInitials(profile);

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
        className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#d7ddd8] bg-white/82 text-sm font-semibold text-[#2f312f] shadow-[0_10px_20px_rgba(80,86,80,0.08)] transition hover:border-[#cfd8d2] hover:bg-white"
      >
        {avatarSrc ? (
          <Image
            src={avatarSrc}
            alt={`Foto profilo di ${avatarLabel}`}
            fill
            unoptimized
            sizes="40px"
            className="rounded-full object-cover object-center"
          />
        ) : (
          avatarInitials
        )}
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
