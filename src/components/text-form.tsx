"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import type { FormState } from "@/app/actions";
import { Spinner } from "./icons";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  name: string;
  label: string;
  placeholder?: string;
  submitLabel: string;
  submitIcon?: React.ReactNode;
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
  submitIcon,
  defaultValue,
  hidden,
  resetOnSuccess,
  onDone,
  onCancel,
  autoFocus,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);
  const inputId = useId();
  const errorId = useId();

  useEffect(() => {
    if (!state.ok) return;
    if (resetOnSuccess) formRef.current?.reset();
    onDone?.();
  }, [state, resetOnSuccess, onDone]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape" && onCancel) onCancel();
      }}
    >
      {hidden &&
        Object.entries(hidden).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      <div className="flex gap-2">
        <label className="sr-only" htmlFor={inputId}>
          {label}
        </label>
        <input
          id={inputId}
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoFocus={autoFocus}
          maxLength={300}
          autoComplete="off"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? errorId : undefined}
          className="h-11 min-w-0 flex-1 rounded-lg bg-white px-3 text-base ring-1 ring-slate-300 outline-none transition-shadow placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-600 aria-invalid:ring-red-400 sm:text-sm"
        />
        <button
          type="submit"
          disabled={pending}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-slate-800 active:scale-[0.97] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {pending ? <Spinner /> : submitIcon}
          <span>{submitLabel}</span>
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="h-11 shrink-0 rounded-lg px-3 text-sm font-medium text-slate-700 ring-1 ring-slate-300 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            Cancel
          </button>
        )}
      </div>
      {state.error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-700 motion-safe:animate-enter">
          {state.error}
        </p>
      )}
    </form>
  );
}
