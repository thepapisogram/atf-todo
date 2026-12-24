import type { Metadata } from "next";
import { Suspense } from "react";
import { createListAction } from "@/app/actions";
import { Header } from "@/components/header";
import { ListIcon, PlusIcon } from "@/components/icons";
import { ListRow } from "@/components/list-row";
import { PageSkeleton } from "@/components/page-skeleton";
import { TextForm } from "@/components/text-form";
import { requireUser } from "@/lib/session";
import { getLists } from "@/lib/todos";

export const metadata: Metadata = { title: "Your lists · Trailblazers To-Do" };

export default function ListsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ListsContent />
    </Suspense>
  );
}

async function ListsContent() {
  const user = await requireUser();
  const lists = await getLists(user.id);
  const openTotal = lists.reduce((sum, list) => sum + list.openCount, 0);

  return (
    <>
      <Header email={user.email} />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Your lists</h1>
        <p className="mt-1 text-sm text-slate-600">
          {lists.length === 0
            ? "Start by creating a list."
            : `${lists.length} ${lists.length === 1 ? "list" : "lists"} · ${openTotal} open ${openTotal === 1 ? "item" : "items"}`}
        </p>
        <div className="mt-5">
          <TextForm
            action={createListAction}
            name="name"
            label="New list name"
            placeholder="New list, e.g. Groceries"
            submitLabel="Create"
            submitIcon={<PlusIcon />}
            resetOnSuccess
          />
        </div>
        {lists.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center motion-safe:animate-enter">
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <ListIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-medium text-slate-900">No lists yet</p>
            <p className="mt-1 text-sm text-slate-600">Type a name above and press Create.</p>
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {lists.map((list) => (
              <ListRow key={list.id} list={list} />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
