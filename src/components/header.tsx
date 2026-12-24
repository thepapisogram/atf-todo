import Link from "next/link";
import { Logo } from "./logo";
import { SignOutButton } from "./sign-out-button";

export function Header({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-3 px-4">
        <Link href="/lists" aria-label="Trailblazers To-Do, your lists" className="rounded-lg focus-visible:outline-2 focus-visible:outline-emerald-600">
          <Logo />
        </Link>
        <div className="flex min-w-0 items-center gap-3 text-sm">
          <span className="hidden truncate text-slate-500 sm:inline">{email}</span>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
