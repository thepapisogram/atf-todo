"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { EyeIcon, EyeOffIcon, Spinner } from "./icons";
import { Logo } from "./logo";

type Mode = "login" | "signup";

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "That email and password don't match an account.",
  USER_ALREADY_EXISTS: "An account with this email already exists. Try logging in.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "An account with this email already exists. Try logging in.",
  PASSWORD_TOO_SHORT: "Use at least 8 characters for your password.",
  INVALID_EMAIL: "Enter a valid email address.",
};

export function AuthForm({ mode }: { mode: Mode }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isSignup = mode === "signup";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim();

    if (!email || !password || (isSignup && !name)) {
      setError(isSignup ? "Fill in your name, email and password." : "Fill in your email and password.");
      return;
    }
    if (isSignup && password.length < 8) {
      setError(MESSAGES.PASSWORD_TOO_SHORT);
      return;
    }

    setPending(true);
    setError(null);
    const { error: authError } = isSignup
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password });

    if (authError) {
      setPending(false);
      setError(
        (authError.code && MESSAGES[authError.code]) ||
          authError.message ||
          "Something went wrong. Please try again.",
      );
      return;
    }
    // A full page load starts the new session with fresh data, never a previous user's cached lists.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full reload is intended at the login boundary
    window.location.assign("/lists");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm motion-safe:animate-enter">
        <div className="mb-6 flex justify-center">
          <Logo size="lg" />
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <h1 className="text-xl font-semibold tracking-tight">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isSignup ? "Keep your to-do lists in one place, on any device." : "Log in to see your lists."}
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            {isSignup && <Field label="Name" name="name" type="text" autoComplete="name" />}
            <Field label="Email" name="email" type="email" autoComplete="email" />
            <Field
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              hint={isSignup ? "At least 8 characters." : undefined}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="flex h-full items-center px-3 text-slate-500 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              }
            />

            <div aria-live="polite">
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-100 motion-safe:animate-enter"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={pending}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 font-medium text-white transition-[background-color,transform] duration-150 hover:bg-slate-800 active:scale-[0.98] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              {pending && <Spinner />}
              {pending ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          {isSignup ? "Already have an account? " : "New here? "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="font-medium text-emerald-700 underline-offset-4 hover:underline"
          >
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  hint,
  trailing,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete: string;
  hint?: string;
  trailing?: React.ReactNode;
}) {
  // A unique id per render, so a login and a sign-up form kept alive by the
  // router never share an id (the label would name both fields).
  const id = useId();
  const hintId = `${id}-hint`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <div className="mt-1 flex h-11 overflow-hidden rounded-lg bg-white ring-1 ring-slate-300 transition-shadow focus-within:ring-2 focus-within:ring-emerald-600">
        <input
          id={id}
          name={name}
          aria-describedby={hint ? hintId : undefined}
          type={type}
          autoComplete={autoComplete}
          className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none sm:text-sm"
        />
        {trailing}
      </div>
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}
