"use client";

import { useState } from "react";

type Props = {
  action: (formData: FormData) => Promise<void>;
  hidden: Record<string, string>;
  question: string;
  label?: string;
};

/** A delete button that asks "Are you sure?" inline before it deletes anything. */
export function ConfirmDelete({ action, hidden, question, label = "Delete" }: Props) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        className="rounded-md px-2 py-1 text-sm text-red-700 hover:bg-red-50"
      >
        {label}
      </button>
    );
  }

  return (
    <form action={action} className="flex flex-wrap items-center gap-2 text-sm">
      {Object.entries(hidden).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <span className="text-slate-700">{question}</span>
      <button type="submit" className="rounded-md bg-red-700 px-2 py-1 font-medium text-white hover:bg-red-600">
        Yes, delete
      </button>
      <button
        type="button"
        onClick={() => setAsking(false)}
        className="rounded-md border border-slate-300 px-2 py-1 hover:bg-slate-100"
      >
        Cancel
      </button>
    </form>
  );
}
