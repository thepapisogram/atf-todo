"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { deleteListAction, renameListAction } from "@/app/actions";
import type { ListSummary } from "@/lib/todos";
import { ConfirmDelete } from "./confirm-delete";
import { TextForm } from "./text-form";

export function ListRow({ list }: { list: ListSummary }) {
  const [editing, setEditing] = useState(false);
  const stopEditing = useCallback(() => setEditing(false), []);

  return (
    <li className="rounded-lg border border-slate-200 bg-white p-3">
      {editing ? (
        <TextForm
          action={renameListAction}
          name="name"
          label={`New name for ${list.name}`}
          defaultValue={list.name}
          submitLabel="Save"
          hidden={{ listId: list.id }}
          onDone={stopEditing}
          onCancel={stopEditing}
          autoFocus
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href={`/lists/${list.id}`} className="min-w-0 flex-1">
            <span className="block truncate font-medium">{list.name}</span>
            <span className="text-sm text-slate-600">
              {list.openCount} open {list.openCount === 1 ? "item" : "items"}
              {list.totalCount > list.openCount && ` · ${list.totalCount - list.openCount} done`}
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-md px-2 py-1 text-sm hover:bg-slate-100"
            >
              Rename
            </button>
            <ConfirmDelete
              action={deleteListAction}
              hidden={{ listId: list.id }}
              question={`Delete "${list.name}" and its ${list.totalCount} ${list.totalCount === 1 ? "item" : "items"}?`}
            />
          </div>
        </div>
      )}
    </li>
  );
}
