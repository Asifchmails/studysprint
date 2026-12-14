import "server-only";
import { createClient } from "@supabase/supabase-js";

export type DeckSummary = {
  id: string;
  name: string;
  cardCount: number;
};

export type Deck = {
  id: string;
  name: string;
};

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
};

// Postgres code for "invalid input syntax" (for example a bad UUID).
const INVALID_TEXT_REPRESENTATION = "22P02";

function getClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Set SUPABASE_URL and SUPABASE_SECRET_KEY.");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getClient()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not list decks: ${error.message}`);

  return data.map((deck) => ({
    id: deck.id,
    name: deck.name,
    cardCount: deck.cards[0]?.count ?? 0,
  }));
}

export async function createDeck(name: string): Promise<void> {
  const { error } = await getClient().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

// Give back the deck, or null for an unknown ID or a bad ID format.
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await getClient()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    if (error.code === INVALID_TEXT_REPRESENTATION) return null;
    throw new Error(`Could not get the deck: ${error.message}`);
  }
  return data;
}

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getClient()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not list cards: ${error.message}`);
  return data;
}

export async function createCard(
  deckId: string,
  front: string,
  back: string,
): Promise<void> {
  const { error } = await getClient()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}

// Give back the card's current box, or null if the card does not exist
// (another visitor may have deleted it) or the ID format is bad.
export async function getCardBox(cardId: string): Promise<number | null> {
  const { data, error } = await getClient()
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .maybeSingle();
  if (error) {
    if (error.code === INVALID_TEXT_REPRESENTATION) return null;
    throw new Error(`Could not get the card: ${error.message}`);
  }
  return data ? data.box : null;
}

export async function updateCardBox(
  cardId: string,
  box: number,
): Promise<void> {
  const { error } = await getClient()
    .from("cards")
    .update({ box })
    .eq("id", cardId);
  if (error) throw new Error(`Could not save the box: ${error.message}`);
}

// Delete a deck. The database cascade also deletes its cards. Deleting a
// deck that is already gone is not an error.
export async function deleteDeck(deckId: string): Promise<void> {
  const { error } = await getClient().from("decks").delete().eq("id", deckId);
  if (error) throw new Error(`Could not delete the deck: ${error.message}`);
}

// Delete one card. Deleting a card that is already gone is not an error.
export async function deleteCard(cardId: string): Promise<void> {
  const { error } = await getClient().from("cards").delete().eq("id", cardId);
  if (error) throw new Error(`Could not delete the card: ${error.message}`);
}
