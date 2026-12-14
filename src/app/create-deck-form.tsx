"use client";

import { useActionState } from "react";
import { createDeckAction } from "./actions";

export function CreateDeckForm() {
  const [state, formAction, isPending] = useActionState(createDeckAction, {
    error: null,
    name: "",
  });

  return (
    <form action={formAction}>
      <label htmlFor="deck-name" className="block font-medium">
        New deck name
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          autoComplete="off"
          defaultValue={state.name}
          aria-invalid={state.error !== null}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="min-w-0 flex-1 rounded-md border border-slate-400 bg-white px-3 py-2"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 disabled:opacity-60"
        >
          {isPending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className="mt-2 text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
