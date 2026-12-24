"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signOut() {
    setPending(true);
    setFailed(false);
    const { error } = await authClient.signOut();
    if (error) {
      setPending(false);
      setFailed(true);
      return;
    }
    // A full page load clears every cached page and form state, so nothing from
    // this session (lists, a stuck "Logging out…" button) survives into the next one.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full reload is intended at the login boundary
    window.location.assign("/login");
  }

  return (
    <div className="flex items-center gap-2">
      {failed && (
        <span role="alert" className="text-red-700">
          Couldn&apos;t log out. Try again.
        </span>
      )}
      <button
        type="button"
        onClick={signOut}
        disabled={pending}
        className="rounded-md border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-100 disabled:opacity-60"
      >
        {pending ? "Logging out…" : "Log out"}
      </button>
    </div>
  );
}
