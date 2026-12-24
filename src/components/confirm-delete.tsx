"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Spinner, TrashIcon } from "./icons";

type Props = {
  action: (formData: FormData) => Promise<void>;
  hidden: Record<string, string>;
  question: string;
  /** Accessible name of the delete button, e.g. 'Delete "Groceries"'. */
  label: string;
  showText?: boolean;
  /** Tells the row when the confirmation opens or closes, so it can give it the full width. */
  onAskingChange?: (asking: boolean) => void;
};

/** A delete button that asks "Are you sure?" inline before it deletes anything. */
export function ConfirmDelete({ action, hidden, question, label, showText = false, onAskingChange }: Props) {
  const [asking, setAskingState] = useState(false);
  const setAsking = (next: boolean) => {
    setAskingState(next);
    onAskingChange?.(next);
  };

  if (!asking) {
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        aria-label={label}
        title={label}
        className="flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-lg px-2 text-sm text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600"
      >
        <TrashIcon />
        {showText && <span>Delete</span>}
      </button>
    );
  }

  return (
    <form
      action={action}
      onKeyDown={(event) => {
        if (event.key === "Escape") setAsking(false);
      }}
      className="flex w-full flex-wrap items-center justify-end gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm ring-1 ring-red-100 motion-safe:animate-enter sm:w-auto"
    >
      {Object.entries(hidden).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <span className="mr-auto text-red-900">{question}</span>
      <button
        type="button"
        autoFocus
        onClick={() => setAsking(false)}
        className="h-9 rounded-lg bg-white px-3 font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-slate-900"
      >
        Cancel
      </button>
      <DeleteSubmit />
    </form>
  );
}

function DeleteSubmit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-9 items-center gap-1.5 rounded-lg bg-red-600 px-3 font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      {pending && <Spinner />}
      Yes, delete
    </button>
  );
}
