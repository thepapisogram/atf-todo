"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { deleteListAction, renameListAction } from "@/app/actions";
import type { ListSummary } from "@/lib/todos";
import { ConfirmDelete } from "./confirm-delete";
import { ChevronRightIcon, PencilIcon } from "./icons";
import { ProgressBar } from "./progress-bar";
import { TextForm } from "./text-form";

export function ListRow({ list }: { list: ListSummary }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const stopEditing = useCallback(() => setEditing(false), []);
  const doneCount = list.totalCount - list.openCount;

  return (
    <li className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md motion-safe:animate-enter">
      {editing ? (
        <div className="p-3">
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
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2 p-2 pl-4">
          <Link
            href={`/lists/${list.id}`}
            aria-label={`${list.name}, ${list.openCount} open ${list.openCount === 1 ? "item" : "items"}`}
            className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg py-2 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate font-medium text-slate-900">{list.name}</span>
                <span className="shrink-0 text-sm text-slate-500">
                  <span className="font-medium text-slate-900">{list.openCount}</span> open
                </span>
              </div>
              <div className="mt-2">
                <ProgressBar
                  done={doneCount}
                  total={list.totalCount}
                  label={`${doneCount} of ${list.totalCount} items done in ${list.name}`}
                />
              </div>
            </div>
            <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <div className={confirming ? "w-full" : "flex items-center"}>
            {!confirming && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                aria-label={`Rename "${list.name}"`}
                title="Rename"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <PencilIcon />
              </button>
            )}
            <ConfirmDelete
              action={deleteListAction}
              hidden={{ listId: list.id }}
              label={`Delete "${list.name}"`}
              onAskingChange={setConfirming}
              question={`Delete "${list.name}" and its ${list.totalCount} ${list.totalCount === 1 ? "item" : "items"}?`}
            />
          </div>
        </div>
      )}
    </li>
  );
}
