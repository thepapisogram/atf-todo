"use client";

import { useCallback, useState } from "react";
import { deleteItemAction, editItemAction } from "@/app/actions";
import type { Item } from "@/lib/todos";
import { ConfirmDelete } from "./confirm-delete";
import { CheckIcon, PencilIcon } from "./icons";
import { TextForm } from "./text-form";

type Props = { item: Item; listId: string; onToggle: () => void };

export function ItemRow({ item, listId, onToggle }: Props) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const stopEditing = useCallback(() => setEditing(false), []);

  if (editing) {
    return (
      <li className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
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
      className={`flex flex-wrap items-center gap-3 rounded-xl px-3 py-2 ring-1 transition-colors motion-safe:animate-enter ${
        item.done ? "bg-slate-50 ring-slate-200/70" : "bg-white shadow-sm ring-slate-200"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        role="checkbox"
        aria-checked={item.done}
        aria-label={item.text}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-emerald-600"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-150 ${
            item.done
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-slate-300 bg-white hover:border-emerald-500"
          }`}
        >
          {item.done && <CheckIcon className="h-3.5 w-3.5 motion-safe:animate-pop" />}
        </span>
      </button>
      <span
        className={`min-w-0 flex-1 break-words transition-colors duration-150 ${
          item.done ? "text-slate-400 line-through decoration-slate-300" : "text-slate-900"
        }`}
      >
        {item.text}
      </span>
      <div className={confirming ? "w-full" : "flex items-center"}>
        {!confirming && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            aria-label={`Edit "${item.text}"`}
            title="Edit"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <PencilIcon />
          </button>
        )}
        <ConfirmDelete
          action={deleteItemAction}
          hidden={{ listId, itemId: item.id }}
          label={`Delete "${item.text}"`}
          question="Delete this item?"
          onAskingChange={setConfirming}
        />
      </div>
    </li>
  );
}
