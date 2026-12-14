"use client";

import { useActionState, useState } from "react";
import { addCardAction, type AddCardState } from "../../actions";

const initialState: AddCardState = { error: null, front: "", back: "" };
const MAX = 200;

export function AddCardForm({ deckId }: { deckId: string }) {
  const action = addCardAction.bind(null, deckId);
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [frontLen, setFrontLen] = useState(state.front.length);
  const [backLen, setBackLen] = useState(state.back.length);

  // The form resets its inputs to the returned state after each submit.
  // Keep the counters in step by syncing when a new state object arrives
  // (0 after a save, the kept text length after an error). This is the
  // render-time sync pattern, not an effect.
  const [shownState, setShownState] = useState(state);
  if (shownState !== state) {
    setShownState(state);
    setFrontLen(state.front.length);
    setBackLen(state.back.length);
  }

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <Field
        id="card-front"
        name="front"
        label="Front"
        defaultValue={state.front}
        length={frontLen}
        onInput={(value) => setFrontLen(value.length)}
      />
      <div className="mt-4">
        <Field
          id="card-back"
          name="back"
          label="Back"
          defaultValue={state.back}
          length={backLen}
          onInput={(value) => setBackLen(value.length)}
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="mt-4 min-h-[48px] rounded-xl bg-accent px-6 py-3 font-medium text-white shadow-sm hover:opacity-90 disabled:opacity-60"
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

function Field({
  id,
  name,
  label,
  defaultValue,
  length,
  onInput,
}: {
  id: string;
  name: string;
  label: string;
  defaultValue: string;
  length: number;
  onInput: (value: string) => void;
}) {
  const over = length > MAX;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="block font-medium">
          {label}
        </label>
        <span className={`text-sm ${over ? "text-red-700" : "text-slate-500"}`}>
          {length} / {MAX}
        </span>
      </div>
      <input
        id={id}
        name={name}
        type="text"
        autoComplete="off"
        defaultValue={defaultValue}
        aria-invalid={over}
        onChange={(event) => onInput(event.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 focus:border-accent focus:outline-none"
      />
    </div>
  );
}
