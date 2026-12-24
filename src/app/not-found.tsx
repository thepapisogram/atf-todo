import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 text-center">
      <div className="motion-safe:animate-enter">
        <Logo size="lg" />
        <h1 className="mt-8 text-2xl font-semibold tracking-tight">Not found</h1>
        <p className="mt-2 text-slate-600">This page or list doesn&apos;t exist, or it isn&apos;t yours.</p>
        <Link
          href="/lists"
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-slate-900 px-4 font-medium text-white transition-colors hover:bg-slate-800"
        >
          Back to your lists
        </Link>
      </div>
    </main>
  );
}
