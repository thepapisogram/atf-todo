import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-sm px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Not found</h1>
      <p className="mt-2 text-slate-600">This page or list doesn&apos;t exist, or it isn&apos;t yours.</p>
      <Link href="/lists" className="mt-6 inline-block font-medium underline">
        Back to your lists
      </Link>
    </main>
  );
}
