"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/app/actions";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  name: string;
  label: string;
  placeholder?: string;
  submitLabel: string;
  defaultValue?: string;
  hidden?: Record<string, string>;
  resetOnSuccess?: boolean;
  onDone?: () => void;
  onCancel?: () => void;
  autoFocus?: boolean;
};

/** A one-field form (new list, rename, add or edit item) that shows server-side errors. */
export function TextForm({
  action,
  name,
  label,
  placeholder,
  submitLabel,
  defaultValue,
  hidden,
  resetOnSuccess,
  onDone,
  onCancel,
  autoFocus,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.ok) return;
    if (resetOnSuccess) formRef.current?.reset();
    onDone?.();
  }, [state, resetOnSuccess, onDone]);

  return (
    <form ref={formRef} action={formAction} className="w-full">
      {hidden &&
        Object.entries(hidden).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      <div className="flex gap-2">
        <label className="sr-only" htmlFor={`${name}-${hidden?.itemId ?? hidden?.listId ?? "new"}`}>
          {label}
        </label>
        <input
          id={`${name}-${hidden?.itemId ?? hidden?.listId ?? "new"}`}
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoFocus={autoFocus}
          maxLength={300}
          aria-invalid={Boolean(state.error)}
          className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
      {state.error && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
