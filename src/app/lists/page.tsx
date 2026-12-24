import type { Metadata } from "next";
import { Suspense } from "react";
import { createListAction } from "@/app/actions";
import { Header } from "@/components/header";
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

  return (
    <>
      <Header email={user.email} />
      <main className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="text-2xl font-semibold">Your lists</h1>
        <div className="mt-4">
          <TextForm
            action={createListAction}
            name="name"
            label="New list name"
            placeholder="New list, e.g. Groceries"
            submitLabel="Create list"
            resetOnSuccess
          />
        </div>
        {lists.length === 0 ? (
          <p className="mt-8 text-center text-slate-600">No lists yet. Create your first one above.</p>
        ) : (
          <ul className="mt-6 space-y-2">
            {lists.map((list) => (
              <ListRow key={list.id} list={list} />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
