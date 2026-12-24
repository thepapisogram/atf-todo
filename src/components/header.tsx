import Link from "next/link";
import { SignOutButton } from "./sign-out-button";

export function Header({ email }: { email: string }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/lists" className="font-semibold">
          Trailblazers To-Do
        </Link>
        <div className="flex min-w-0 items-center gap-3 text-sm">
          <span className="hidden truncate text-slate-600 sm:inline">{email}</span>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
