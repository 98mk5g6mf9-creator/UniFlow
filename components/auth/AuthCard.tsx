"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { saveProfile } from "../../lib/profile-store";
import Card from "../ui/Card";

type AuthMode = "login" | "register";

const authCopy: Record<
  AuthMode,
  {
    title: string;
    subtitle: string;
    cta: string;
    switchText: string;
    switchLabel: string;
  }
> = {
  login: {
    title: "Accedi a UniFlow",
    subtitle: "Rientra nel tuo spazio con un accesso rapido e pulito.",
    cta: "Accedi",
    switchText: "Non hai un account?",
    switchLabel: "Registrati",
  },
  register: {
    title: "Crea il tuo account",
    subtitle: "Attiva il tuo spazio personale e inizia da una base chiara.",
    cta: "Registrati",
    switchText: "Hai già un account?",
    switchLabel: "Accedi",
  },
};

function getMode(mode: string | null): AuthMode {
  return mode === "register" ? "register" : "login";
}

interface FieldProps {
  label: string;
  name: string;
  onChange: (value: string) => void;
  type?: "email" | "password" | "text";
  placeholder: string;
  required?: boolean;
  value: string;
}

function AuthField({
  label,
  name,
  onChange,
  type = "text",
  placeholder,
  required = true,
  value,
}: FieldProps) {
  return (
    <label className="flex flex-col gap-2.5 rounded-[1.35rem] border border-ink/10 bg-paper/72 p-4 sm:p-[1.05rem]">
      <span className="text-[11px] leading-4 font-medium uppercase tracking-[0.22em] text-muted">
        {label}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="h-12 w-full rounded-[1rem] border border-ink/10 bg-surface px-4 text-sm leading-5 text-ink shadow-sm outline-none transition placeholder:text-muted/70 focus:border-accent focus:bg-paper"
      />
    </label>
  );
}

export default function AuthCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentMode = searchParams.get("mode");
  const mode = getMode(currentMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentMode !== "login" && currentMode !== "register") {
      router.replace("/auth?mode=login");
    }
  }, [currentMode, router]);

  useEffect(() => {
    let isCancelled = false;

    const loadSession = async () => {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
          credentials: "include",
        });
        const payload = (await response.json()) as {
          user: { email: string; name: string } | null;
        };

        if (!isCancelled && payload.user) {
          router.replace("/dashboard");
        }
      } catch {
        // Leave the auth page usable if the session check fails.
      }
    };

    void loadSession();
    return () => {
      isCancelled = true;
    };
  }, [router]);

  const copy = authCopy[mode];
  const alternateMode: AuthMode = mode === "login" ? "register" : "login";
  const redirectTarget = searchParams.get("redirect") || "/dashboard";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    void (async () => {
      try {
        const response = await fetch(`/api/auth/${mode === "login" ? "login" : "register"}`, {
          method: "POST",
          credentials: "include",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        });

        const payload = (await response.json()) as {
          error?: string;
          user?: { email: string; name: string };
        };

        if (!response.ok || !payload.user) {
          setError(payload.error ?? "Impossibile completare la richiesta.");
          setIsSubmitting(false);
          return;
        }

        const [firstName = "", ...rest] = payload.user.name.trim().split(/\s+/);
        saveProfile({
          email: payload.user.email,
          firstName,
          lastName: rest.join(" "),
          name: payload.user.name,
        });

        router.push(redirectTarget);
        router.refresh();
      } catch {
        setError("Si è verificato un errore. Riprova.");
        setIsSubmitting(false);
      }
    })();
  };

  return (
    <div className="mx-auto flex min-h-[72vh] w-full max-w-[36rem] items-center justify-center px-1 sm:px-3">
      <Card className="w-full border-white/55 bg-[rgba(255,255,255,0.9)] p-5 shadow-[0_24px_60px_rgba(84,113,93,0.10)] sm:p-7">
        <div className="flex flex-col gap-7 sm:gap-8">
          <div className="flex flex-col gap-2.5">
            <p className="text-[11px] leading-4 uppercase tracking-[0.26em] text-muted">
              UniFlow
            </p>
            <h1 className="max-w-[24rem] font-display text-[2rem] leading-[1.06] tracking-[-0.04em] text-ink sm:text-[2.45rem]">
              {copy.title}
            </h1>
            <p className="max-w-[26rem] text-sm leading-6 text-muted sm:text-[0.95rem]">
              {copy.subtitle}
            </p>
          </div>

          <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
            {mode === "register" ? (
              <AuthField
                label="Nome"
                name="name"
                onChange={setName}
                placeholder="Il tuo nome"
                value={name}
              />
            ) : null}
            <AuthField
              label="Email"
              name="email"
              onChange={setEmail}
              type="email"
              placeholder="nome@universita.it"
              value={email}
            />
            <AuthField
              label="Password"
              name="password"
              onChange={setPassword}
              type="password"
              placeholder="Inserisci la password"
              value={password}
            />

            {error ? (
              <p className="rounded-[1rem] border border-[#ead4d4] bg-[#fff6f6] px-4 py-3 text-sm leading-6 text-[#8d4d4d]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 inline-flex h-12 w-full items-center justify-center rounded-[1rem] bg-accent px-5 text-sm font-semibold leading-5 text-paper shadow-[0_14px_28px_rgba(113,149,138,0.22)] transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="truncate">
                {isSubmitting ? "Accesso in corso..." : copy.cta}
              </span>
            </button>
          </form>

          <p className="text-sm leading-6 text-muted">
            {copy.switchText}{" "}
            <Link
              href={`/auth?mode=${alternateMode}${
                redirectTarget !== "/dashboard"
                  ? `&redirect=${encodeURIComponent(redirectTarget)}`
                  : ""
              }`}
              className="font-semibold text-accent transition hover:text-accent-strong"
            >
              {copy.switchLabel}
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
