"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "../../actions";

const initialState: AddCardState = { error: null, front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const action = addCardAction.bind(null, deckId);
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="rounded-md border border-slate-200 bg-white p-4">
      <div>
        <label htmlFor="card-front" className="block font-medium">
          Front
        </label>
        <input
          id="card-front"
          name="front"
          type="text"
          autoComplete="off"
          defaultValue={state.front}
          className="mt-2 w-full rounded-md border border-slate-400 bg-white px-3 py-2"
        />
      </div>
      <div className="mt-3">
        <label htmlFor="card-back" className="block font-medium">
          Back
        </label>
        <input
          id="card-back"
          name="back"
          type="text"
          autoComplete="off"
          defaultValue={state.back}
          className="mt-2 w-full rounded-md border border-slate-400 bg-white px-3 py-2"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="mt-4 rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 disabled:opacity-60"
      >
        {isPending ? "Adding…" : "Add card"}
      </button>
      {state.error && (
        <p role="alert" className="mt-3 text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
