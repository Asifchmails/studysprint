"use server";

import { revalidatePath } from "next/cache";
import { createCard, createDeck } from "@/lib/db";
import { validateCardText, validateDeckName } from "@/lib/study";

export type CreateDeckState = {
  error: string | null;
  // The typed name. The form shows it again after an error.
  name: string;
};

export async function createDeckAction(
  _previousState: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const input = formData.get("name");
  const name = typeof input === "string" ? input : "";

  const result = validateDeckName(name);
  if (!result.ok) return { error: result.error, name };

  try {
    await createDeck(result.value);
  } catch (error) {
    console.error(error);
    return { error: "The deck was not saved. Try again.", name };
  }

  revalidatePath("/");
  return { error: null, name: "" };
}

export type AddCardState = {
  error: string | null;
  // The typed text. The form shows it again after an error.
  front: string;
  back: string;
};

export async function addCardAction(
  deckId: string,
  _previousState: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const frontInput = formData.get("front");
  const backInput = formData.get("back");
  const front = typeof frontInput === "string" ? frontInput : "";
  const back = typeof backInput === "string" ? backInput : "";

  const frontResult = validateCardText("front", front);
  if (!frontResult.ok) return { error: frontResult.error, front, back };
  const backResult = validateCardText("back", back);
  if (!backResult.ok) return { error: backResult.error, front, back };

  try {
    await createCard(deckId, frontResult.value, backResult.value);
  } catch (error) {
    console.error(error);
    return { error: "The card was not saved. Try again.", front, back };
  }

  // The deck page shows the new card. The deck list shows the new count.
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { error: null, front: "", back: "" };
}
