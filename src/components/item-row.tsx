"use client";

import { useCallback, useState } from "react";
import { deleteItemAction, editItemAction, toggleItemAction } from "@/app/actions";
import type { Item } from "@/lib/todos";
import { ConfirmDelete } from "./confirm-delete";
import { TextForm } from "./text-form";

export function ItemRow({ item, listId }: { item: Item; listId: string }) {
  const [editing, setEditing] = useState(false);
  const stopEditing = useCallback(() => setEditing(false), []);

  if (editing) {
    return (
      <li className="rounded-lg border border-slate-200 bg-white p-3">
        <TextForm
          action={editItemAction}
          name="text"
          label="Edit item"
          defaultValue={item.text}
          submitLabel="Save"
          hidden={{ listId, itemId: item.id }}
          onDone={stopEditing}
          onCancel={stopEditing}
          autoFocus
        />
      </li>
    );
  }

  return (
    <li
      className={`flex flex-wrap items-center gap-3 rounded-lg border p-3 ${
        item.done ? "border-slate-100 bg-slate-100" : "border-slate-200 bg-white"
      }`}
    >
      <form action={toggleItemAction}>
        <input type="hidden" name="listId" value={listId} />
        <input type="hidden" name="itemId" value={item.id} />
        <input type="hidden" name="done" value={String(!item.done)} />
        <button
          type="submit"
          aria-label={item.done ? `Mark "${item.text}" as not done` : `Mark "${item.text}" as done`}
          aria-pressed={item.done}
          className={`flex h-6 w-6 items-center justify-center rounded border-2 ${
            item.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-400 bg-white"
          }`}
        >
          {item.done && "✓"}
        </button>
      </form>
      <span className={`min-w-0 flex-1 break-words ${item.done ? "text-slate-500 line-through" : ""}`}>
        {item.text}
      </span>
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => setEditing(true)} className="rounded-md px-2 py-1 text-sm hover:bg-slate-200">
          Edit
        </button>
        <ConfirmDelete action={deleteItemAction} hidden={{ listId, itemId: item.id }} question="Delete this item?" />
      </div>
    </li>
  );
}
