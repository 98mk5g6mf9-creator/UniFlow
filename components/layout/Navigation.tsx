"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AccountMenu from "../auth/AccountMenu";

export default function Navigation() {
  const pathname = usePathname();
  const isProductArea =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/calendar") ||
    pathname.startsWith("/appunti") ||
    pathname.startsWith("/ai") ||
    pathname.startsWith("/community") ||
    pathname.startsWith("/profile");
  const faqHref = pathname === "/" ? "#faq" : "/#faq";

  const navLinks = isProductArea
    ? [
        { href: "/dashboard", label: "Home" },
        { href: "/appunti", label: "Appunti" },
        { href: "/community", label: "Community" },
        { href: "/ai", label: "AI Help" },
        { href: "/faq", label: "FAQ" },
        { href: "/profile", label: "Profilo" },
      ]
    : [
        { href: "/#home", label: "Home" },
        { href: "/#come-funziona", label: "Come funziona" },
        { href: faqHref, label: "FAQ" },
        { href: "/#contatti", label: "Contatti" },
      ];

  return (
    <header className="relative z-50 mx-auto w-full max-w-[92rem] px-4 pt-4 md:px-6 md:pt-6">
      <div className="relative overflow-visible flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-white/80 bg-[rgba(255,255,255,0.72)] px-5 py-3.5 shadow-[0_18px_42px_rgba(92,105,98,0.10)] backdrop-blur-xl md:px-7">
        <Link href={isProductArea ? "/dashboard" : "/"} className="flex items-center gap-2.5">
          <span className="relative flex h-[42px] w-[42px] flex-none items-center justify-center overflow-hidden rounded-[16px]">
            <Image
              src="/assets/logo-uf-official.png"
              alt="UniFlow logo"
              width={768}
              height={512}
              sizes="42px"
              unoptimized
              className="h-full w-full scale-[1.68] object-cover object-center"
              priority
            />
          </span>
          <span className="pb-[1px] text-[2rem] font-semibold tracking-[-0.05em] text-[#2a2c2a]">
            UniFlow
          </span>
        </Link>

        <nav className="hidden flex-1 items-center gap-9 pl-6 text-[1.03rem] text-[#424742] lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-[#212420]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {isProductArea ? (
            <AccountMenu />
          ) : (
            <>
              <Link
                href="/auth?mode=login"
                className="rounded-full px-3 py-2 text-[1.02rem] text-[#494d49] transition hover:text-[#212420]"
              >
                Accedi
              </Link>
              <Link
                href="/auth?mode=register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[0.95rem] bg-[#73978c] px-6 text-[1.02rem] font-semibold text-white shadow-[0_12px_24px_rgba(115,151,140,0.24)] transition hover:bg-[#66877d]"
              >
                Registrati
              </Link>
            </>
          )}
        </div>

        <nav className="flex w-full flex-wrap gap-2 text-sm lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[#dde4df] bg-white/75 px-3 py-2 text-[#505550] transition hover:bg-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
