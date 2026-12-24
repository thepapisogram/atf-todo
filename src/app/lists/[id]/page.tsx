import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { addItemAction, deleteListAction } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { Header } from "@/components/header";
import { ItemRow } from "@/components/item-row";
import { PageSkeleton } from "@/components/page-skeleton";
import { TextForm } from "@/components/text-form";
import { requireUser } from "@/lib/session";
import { getList } from "@/lib/todos";
import { objectIdSchema } from "@/lib/validation";

export const metadata: Metadata = { title: "List · Trailblazers To-Do" };

export default function ListPage({ params }: PageProps<"/lists/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ListContent params={params} />
    </Suspense>
  );
}

async function ListContent({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  if (!objectIdSchema.safeParse(id).success) notFound();

  // getList filters by the user's id, so someone else's list looks exactly like a missing one.
  const list = await getList(user.id, id);
  if (!list) notFound();

  const openCount = list.items.filter((item) => !item.done).length;

  return (
    <>
      <Header email={user.email} />
      <main className="mx-auto max-w-2xl px-4 py-6">
        <Link href="/lists" className="text-sm text-slate-600 hover:underline">
          ← All lists
        </Link>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-semibold">{list.name}</h1>
            <p className="text-sm text-slate-600">
              {openCount} open {openCount === 1 ? "item" : "items"} of {list.items.length}
            </p>
          </div>
          <ConfirmDelete
            action={deleteListAction}
            hidden={{ listId: list.id, redirect: "true" }}
            question="Delete this list and all its items?"
            label="Delete list"
          />
        </div>

        <div className="mt-4">
          <TextForm
            action={addItemAction}
            name="text"
            label="New item"
            placeholder="Add an item"
            submitLabel="Add"
            hidden={{ listId: list.id }}
            resetOnSuccess
          />
        </div>

        {list.items.length === 0 ? (
          <p className="mt-8 text-center text-slate-600">This list is empty. Add your first item above.</p>
        ) : (
          <ul className="mt-6 space-y-2">
            {list.items.map((item) => (
              <ItemRow key={item.id} item={item} listId={list.id} />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
