import "server-only";
import { createClient } from "@supabase/supabase-js";

export type DeckSummary = {
  id: string;
  name: string;
  cardCount: number;
};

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
