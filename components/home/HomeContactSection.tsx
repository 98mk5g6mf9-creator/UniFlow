import type { ReactNode } from "react";

type SocialItem = {
  hoverClassName: string;
  href: string;
  icon: ReactNode;
  label: string;
};

const socials: SocialItem[] = [
  {
    href: "https://www.instagram.com/",
    hoverClassName:
      "hover:border-[#bed8ca] hover:bg-[#f3fbf6] hover:text-[#3f7a5f] hover:shadow-[0_14px_28px_rgba(79,129,101,0.12)]",
    label: "Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "https://www.tiktok.com/",
    hoverClassName:
      "hover:border-[#bed8ca] hover:bg-[#f3fbf6] hover:text-[#3f7a5f] hover:shadow-[0_14px_28px_rgba(79,129,101,0.12)]",
    label: "TikTok",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 4c.5 2.1 1.7 3.8 4 4.6v2.6c-1.5 0-2.8-.4-4-1.2v5.3a4.8 4.8 0 1 1-4.8-4.8c.4 0 .8 0 1.2.1v2.7a2.5 2.5 0 1 0 1.3 2.2V4H14Z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/",
    hoverClassName:
      "hover:border-[#bed8ca] hover:bg-[#f3fbf6] hover:text-[#3f7a5f] hover:shadow-[0_14px_28px_rgba(79,129,101,0.12)]",
    label: "LinkedIn",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6.94 8.5a1.46 1.46 0 1 1 0-2.92 1.46 1.46 0 0 1 0 2.92ZM5.7 10.08h2.47V18H5.7v-7.92Zm3.85 0h2.37v1.08h.03c.33-.63 1.14-1.3 2.36-1.3 2.52 0 2.99 1.66 2.99 3.82V18h-2.47v-3.81c0-.91-.02-2.08-1.27-2.08-1.27 0-1.47.99-1.47 2.02V18H9.55v-7.92Z" />
      </svg>
    ),
  },
];

export default function HomeContactSection() {
  return (
    <section
      id="contatti"
      className="relative scroll-mt-28 overflow-hidden rounded-[2.4rem] border border-[#e2ebe5] bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(247,250,248,0.95))] px-5 py-9 shadow-[0_24px_60px_rgba(84,113,93,0.05)] md:px-7 md:py-11"
    >
      <div className="absolute left-1/2 top-0 h-32 w-[26rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,234,226,0.7),rgba(220,234,226,0))] blur-3xl" />

      <div className="relative mx-auto flex max-w-[38rem] flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#7a877f]">Contatti</p>
        <h2 className="mt-3 font-display text-[2rem] leading-[1.02] tracking-[-0.04em] text-[#262b25] md:text-[2.6rem]">
          Contatti
        </h2>
        <p className="mt-3 max-w-[31rem] text-[15px] leading-7 text-[#67736c]">
          Per feedback, domande o collaborazioni, scrivici via mail oppure
          raggiungici sui canali social di UniFlow.
        </p>

        <a
          href="mailto:uniflow.italia@gmail.com"
          className="mt-7 inline-flex min-h-[52px] items-center justify-center rounded-[1rem] border border-[#d6e2da] bg-white px-6 text-sm font-semibold text-[#426453] shadow-[0_12px_28px_rgba(84,113,93,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c7d9d1] hover:bg-[#f5faf7] hover:text-[#35584b] hover:shadow-[0_14px_30px_rgba(95,128,116,0.10)]"
        >
          uniflow.italia@gmail.com
        </a>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-[1rem] border border-[#d7e3db] bg-white/82 text-[#4a6155] shadow-[0_10px_22px_rgba(84,113,93,0.04)] transition duration-200 hover:-translate-y-0.5 ${social.hoverClassName}`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
