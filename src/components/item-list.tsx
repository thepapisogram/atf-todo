"use client";

import { useOptimistic, useTransition } from "react";
import { toggleItemAction } from "@/app/actions";
import type { Item } from "@/lib/todos";
import { CheckIcon } from "./icons";
import { ItemRow } from "./item-row";
import { ProgressBar } from "./progress-bar";

/**
 * Shows a list's items, open ones first. Ticking an item updates the screen at once
 * and saves in the background; if saving fails, the server's state comes back.
 */
export function ItemList({ items, listId, listName }: { items: Item[]; listId: string; listName: string }) {
  const [optimisticItems, setDone] = useOptimistic(items, (current, change: { id: string; done: boolean }) =>
    current.map((item) => (item.id === change.id ? { ...item, done: change.done } : item)),
  );
  const [, startTransition] = useTransition();

  function toggle(item: Item) {
    const done = !item.done;
    startTransition(async () => {
      setDone({ id: item.id, done });
      const formData = new FormData();
      formData.set("listId", listId);
      formData.set("itemId", item.id);
      formData.set("done", String(done));
      await toggleItemAction(formData);
    });
  }

  const open = optimisticItems.filter((item) => !item.done);
  const done = optimisticItems.filter((item) => item.done);

  if (optimisticItems.length === 0) {
    return (
      <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-10 text-center motion-safe:animate-enter">
        <p className="font-medium text-slate-900">This list is empty</p>
        <p className="mt-1 text-sm text-slate-600">Add your first item above.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between text-sm" aria-live="polite">
        <span className="text-slate-600">
          <span className="font-semibold text-slate-900">{open.length}</span> open{" "}
          {open.length === 1 ? "item" : "items"}
        </span>
        <span className="text-slate-500">
          {done.length} of {optimisticItems.length} done
        </span>
      </div>
      <div className="mt-2">
        <ProgressBar
          done={done.length}
          total={optimisticItems.length}
          label={`${done.length} of ${optimisticItems.length} items done in ${listName}`}
        />
      </div>

      {open.length > 0 ? (
        <ul className="mt-5 space-y-2">
          {open.map((item) => (
            <ItemRow key={item.id} item={item} listId={listId} onToggle={() => toggle(item)} />
          ))}
        </ul>
      ) : (
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-100 motion-safe:animate-enter">
          <CheckIcon className="h-4 w-4" /> Everything on this list is done.
        </p>
      )}

      {done.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Done ({done.length})</h2>
          <ul className="mt-2 space-y-2">
            {done.map((item) => (
              <ItemRow key={item.id} item={item} listId={listId} onToggle={() => toggle(item)} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
