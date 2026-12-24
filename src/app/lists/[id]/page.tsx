import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { addItemAction, deleteListAction } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { Header } from "@/components/header";
import { ArrowLeftIcon, PlusIcon } from "@/components/icons";
import { ItemList } from "@/components/item-list";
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

  return (
    <>
      <Header email={user.email} />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Link
          href="/lists"
          className="inline-flex items-center gap-1.5 rounded-lg text-sm text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          <ArrowLeftIcon /> All lists
        </Link>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <h1 className="min-w-0 break-words text-2xl font-semibold tracking-tight">{list.name}</h1>
          <ConfirmDelete
            action={deleteListAction}
            hidden={{ listId: list.id, redirect: "true" }}
            label={`Delete "${list.name}"`}
            question="Delete this list and all its items?"
            showText
          />
        </div>

        <div className="mt-5">
          <TextForm
            action={addItemAction}
            name="text"
            label="New item"
            placeholder="Add an item"
            submitLabel="Add"
            submitIcon={<PlusIcon />}
            hidden={{ listId: list.id }}
            resetOnSuccess
          />
        </div>

        <ItemList items={list.items} listId={list.id} listName={list.name} />
      </main>
    </>
  );
}
