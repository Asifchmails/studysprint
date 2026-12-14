"use client";

import { useState, useTransition } from "react";
import { deleteCardAction } from "../../actions";

export function DeleteCardButton({
  deckId,
  cardId,
}: {
  deckId: string;
  cardId: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deleteCardAction(deckId, cardId);
      if (!result.ok) setError("The card was not deleted. Try again.");
    });
  }

  return (
    <div className="flex shrink-0 flex-col items-end">
      <button
        type="button"
        onClick={onDelete}
        disabled={isPending}
        className="rounded-md px-2 py-1 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-60"
      >
        {isPending ? "Deleting…" : "Delete"}
      </button>
      {error && (
        <span role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </span>
      )}
    </div>
  );
}
