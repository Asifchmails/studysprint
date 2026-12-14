"use server";

import { revalidatePath } from "next/cache";
import {
  createCard,
  createDeck,
  deleteCard,
  deleteDeck,
  getCardBox,
  updateCardBox,
} from "@/lib/db";
import {
  nextBox,
  validateCardText,
  validateDeckName,
  type Grade,
} from "@/lib/study";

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

// "ok": the box was saved. "gone": the card no longer exists, so the
// session must skip it. "error": the save failed; the user tries again.
export type AnswerResult =
  | { status: "ok"; box: number }
  | { status: "gone" }
  | { status: "error" };

export async function recordAnswerAction(
  cardId: string,
  grade: Grade,
): Promise<AnswerResult> {
  if (grade !== "correct" && grade !== "wrong") return { status: "error" };
  if (typeof cardId !== "string" || cardId === "") return { status: "error" };

  try {
    const box = await getCardBox(cardId);
    if (box === null) return { status: "gone" };
    const updated = nextBox(box, grade);
    await updateCardBox(cardId, updated);
    return { status: "ok", box: updated };
  } catch (error) {
    console.error(error);
    return { status: "error" };
  }
}

export type DeleteResult = { ok: boolean };

export async function deleteDeckAction(deckId: string): Promise<DeleteResult> {
  try {
    await deleteDeck(deckId);
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
  // The deck list shows the decks that are left.
  revalidatePath("/");
  return { ok: true };
}

export async function deleteCardAction(
  deckId: string,
  cardId: string,
): Promise<DeleteResult> {
  try {
    await deleteCard(cardId);
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
  // The deck page shows the box counts. The deck list shows the count.
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { ok: true };
}
