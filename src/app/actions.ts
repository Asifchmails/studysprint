"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/db";
import { validateDeckName } from "@/lib/study";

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
